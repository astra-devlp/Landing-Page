"""Compuerta de calidad del CI: falla solo si la complejidad (CRAP) o la duplicación **empeoran** frente a la línea base.

Lee los reportes de crapper (``.metrics/crap.edn``) y de dryer (``.metrics/dry.edn``) y los compara con
``.github/quality/baseline.json``, que se guarda en el repositorio:

- Una función que **no está** en la línea base, con CRAP ≥ 10, falla.
- Una función que **sí está** y empeora más de 1 punto, quedando en CRAP ≥ 10, falla. Ese punto de margen absorbe el
  ruido de la cobertura.
- Un par duplicado con similitud ≥ 0.8 que no está en la línea base falla. Cada lado se identifica por el archivo y la
  primera línea de la función, no por los números de línea, que cambian con cualquier edición de arriba.
- La deuda vieja no falla. Sin línea base, solo se informa.

    python .github/quality/quality_gate.py                    # comparar
    python .github/quality/quality_gate.py --write-baseline   # aceptar el estado actual como línea base

Sin dependencias: solo la biblioteca estándar.
"""
import argparse
import json
import re
import sys
from pathlib import Path

CRAP_LIMIT = 10.0
DRY_LIMIT = 0.8
NOISE = 1.0  # puntos de CRAP que se toleran en una función ya conocida

_STRING = r'"((?:[^"\\]|\\.)*)"'
_NUMBER = r"([0-9.]+|nil)"
_CRAP_ENTRY = re.compile(
    r"\{:name " + _STRING + r", :namespace " + _STRING + r", :complexity (\d+), :coverage " + _NUMBER
    + r", :crap " + _NUMBER + r"\}"
)
_SPAN = r"\{:file " + _STRING + r", :start-line (\d+), :end-line (\d+)\}"
_DRY_ENTRY = re.compile(r"\{:score ([0-9.]+)\s+:language " + _STRING + r"\s+:left " + _SPAN + r"\s+:right " + _SPAN)


def _unescape(value: str) -> str:
    return value.replace('\\"', '"').replace("\\\\", "\\")


def parse_crap(edn: str) -> dict[str, float]:
    """``módulo.función`` → CRAP. Sin cobertura (``nil``) se usa la complejidad, que es el CRAP con 100 % de
    cobertura. Si el nombre se repite (sobrecargas), queda el peor."""
    scores: dict[str, float] = {}
    for name, namespace, complexity, _coverage, crap in _CRAP_ENTRY.findall(edn):
        key = f"{_unescape(namespace)}.{_unescape(name)}"
        score = float(complexity) if crap == "nil" else float(crap)
        scores[key] = max(score, scores.get(key, 0.0))
    return scores


def _first_line(root: Path, file: str, line: int) -> str:
    path = root / _unescape(file)
    try:
        text = path.read_text(encoding="utf-8", errors="replace").splitlines()[line - 1]
    except (OSError, IndexError):
        text = f"línea {line}"
    return f"{_unescape(file)}: {' '.join(text.split())}"


def parse_dry(edn: str, root: Path, min_score: float = DRY_LIMIT) -> list[tuple[str, str]]:
    """Los pares con similitud ≥ ``min_score``, cada lado como «archivo: primera línea de la función», ordenados."""
    pairs = set()
    for score, _language, left_file, left_start, _le, right_file, right_start, _re in _DRY_ENTRY.findall(edn):
        if float(score) >= min_score:
            left = _first_line(root, left_file, int(left_start))
            right = _first_line(root, right_file, int(right_start))
            pairs.add(tuple(sorted((left, right))))
    return sorted(pairs)


def build_baseline(crap: dict[str, float], dry: list[tuple[str, str]]) -> dict:
    return {
        "crap_limit": CRAP_LIMIT,
        "dry_limit": DRY_LIMIT,
        "crap": {key: round(score, 1) for key, score in sorted(crap.items())},
        "dry": [list(pair) for pair in sorted(dry)],
    }


def regressions(baseline: dict, crap: dict[str, float], dry: list[tuple[str, str]]) -> list[str]:
    known_crap = baseline.get("crap", {})
    found = []
    for key, score in sorted(crap.items()):
        if score < CRAP_LIMIT:
            continue
        old = known_crap.get(key)
        if old is None:
            found.append(f"CRAP nueva: {key} = {score:.1f} (límite {CRAP_LIMIT:g})")
        elif score > old + NOISE:
            crossed = " (límite 10)" if old < CRAP_LIMIT else ""
            found.append(f"CRAP empeoró: {key} {old:.1f} → {score:.1f}{crossed}")
    known_dry = {tuple(pair) for pair in baseline.get("dry", [])}
    found += [f"Duplicación nueva (≥ {DRY_LIMIT:g}): {a} ↔ {b}" for a, b in dry if tuple((a, b)) not in known_dry]
    return found


def summary(crap: dict[str, float], dry: list[tuple[str, str]]) -> str:
    worst = sorted(crap.items(), key=lambda item: -item[1])[:10]
    lines = [f"Funciones medidas: {len(crap)}; con CRAP ≥ {CRAP_LIMIT:g}: {sum(s >= CRAP_LIMIT for s in crap.values())}",
             f"Pares duplicados ≥ {DRY_LIMIT:g}: {len(dry)}", "Peores CRAP:"]
    lines += [f"  {score:7.1f}  {key}" for key, score in worst]
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Compuerta de CRAP y duplicación frente a la línea base.")
    parser.add_argument("--root", default=".", help="Raíz del repositorio (donde está .metrics).")
    parser.add_argument("--baseline", default=".github/quality/baseline.json")
    parser.add_argument("--write-baseline", action="store_true", help="Guardar el estado actual como línea base.")
    args = parser.parse_args(argv)

    root = Path(args.root)
    crap = parse_crap((root / ".metrics" / "crap.edn").read_text(encoding="utf-8"))
    dry = parse_dry((root / ".metrics" / "dry.edn").read_text(encoding="utf-8"), root)
    baseline_path = Path(args.baseline)
    if not baseline_path.is_absolute():
        baseline_path = root / baseline_path
    report = [summary(crap, dry)]

    if args.write_baseline:
        baseline_path.parent.mkdir(parents=True, exist_ok=True)
        baseline_path.write_text(json.dumps(build_baseline(crap, dry), indent=1, ensure_ascii=False) + "\n", "utf-8")
        report.append(f"Línea base escrita en {baseline_path}")
        found = []
    elif not baseline_path.is_file():
        report.append(f"Sin línea base ({baseline_path}): solo se informa. Créala con --write-baseline.")
        found = []
    else:
        found = regressions(json.loads(baseline_path.read_text(encoding="utf-8")), crap, dry)
        report += [f"REGRESIÓN: {line}" for line in found] or ["Sin regresiones frente a la línea base."]

    text = "\n".join(report)
    print(text)
    (root / ".metrics").mkdir(exist_ok=True)
    (root / ".metrics" / "quality-report.txt").write_text(text + "\n", encoding="utf-8")
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())
