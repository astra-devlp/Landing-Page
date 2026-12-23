"""Compuerta de calidad del CI: falla solo si la complejidad (CRAP) o la duplicación empeoran frente a la línea base."""
import json

import pytest

import quality_gate as gate

CRAP_EDN = """{:entries [
  {:name "sell", :namespace "sale.application.register_sale.RegisterSale", :complexity 12, :coverage 40.0, :crap 43.1}
  {:name "health", :namespace "main", :complexity 1, :coverage 100.0, :crap 1.0}
  {:name "say \\"hi\\"", :namespace "x", :complexity 2, :coverage nil, :crap nil}
]}
"""

DRY_EDN = """{:candidates [
 {:score 0.91
  :language "python"
  :left {:file "app/a.py", :start-line 3, :end-line 9}
  :right {:file "app/b.py", :start-line 10, :end-line 18}
  :left-nodes 40
  :right-nodes 44}
 {:score 0.7
  :language "python"
  :left {:file "app/a.py", :start-line 20, :end-line 30}
  :right {:file "app/b.py", :start-line 30, :end-line 40}
  :left-nodes 40
  :right-nodes 44}
]}
"""


@pytest.fixture
def sources(tmp_path):
    (tmp_path / "app").mkdir()
    (tmp_path / "app" / "a.py").write_text("\n\ndef alpha(xs):\n" + "    pass\n" * 30)
    (tmp_path / "app" / "b.py").write_text("\n" * 9 + "    def beta(self, ys):\n" + "    pass\n" * 40)
    return tmp_path


def test_crap_entries_are_read_with_their_score():
    scores = gate.parse_crap(CRAP_EDN)
    assert scores["sale.application.register_sale.RegisterSale.sell"] == 43.1
    assert scores["main.health"] == 1.0
    assert scores['x.say "hi"'] == 2  # sin cobertura: la complejidad (el CRAP con 100 % de cobertura)


def test_the_same_name_twice_keeps_the_worst():
    edn = CRAP_EDN.replace(":crap 1.0}", ":crap 1.0}\n  {:name \"health\", :namespace \"main\", :complexity 3, :coverage 0.0, :crap 12.0}")
    assert gate.parse_crap(edn)["main.health"] == 12.0


def test_duplicates_are_keyed_by_the_first_line_of_each_form_not_by_line_numbers(sources):
    [pair] = gate.parse_dry(DRY_EDN, sources, min_score=0.8)
    assert pair == ("app/a.py: def alpha(xs):", "app/b.py: def beta(self, ys):")


def test_a_clean_baseline_round_trips(sources):
    baseline = gate.build_baseline(gate.parse_crap(CRAP_EDN), gate.parse_dry(DRY_EDN, sources, 0.8))
    assert json.loads(json.dumps(baseline)) == baseline
    assert gate.regressions(baseline, gate.parse_crap(CRAP_EDN), gate.parse_dry(DRY_EDN, sources, 0.8)) == []


def test_old_debt_does_not_fail_but_a_new_function_over_the_limit_does(sources):
    baseline = gate.build_baseline({"m.old": 40.0}, [])
    assert gate.regressions(baseline, {"m.old": 40.0, "m.small": 9.9}, []) == []
    assert gate.regressions(baseline, {"m.old": 40.0, "m.new": 10.0}, []) == [
        "CRAP nueva: m.new = 10.0 (límite 10)"
    ]


def test_an_old_function_that_gets_worse_fails_but_noise_does_not():
    baseline = gate.build_baseline({"m.old": 12.0, "m.was_fine": 4.0}, [])
    assert gate.regressions(baseline, {"m.old": 12.8, "m.was_fine": 4.0}, []) == []
    assert gate.regressions(baseline, {"m.old": 15.0, "m.was_fine": 11.0}, []) == [
        "CRAP empeoró: m.old 12.0 → 15.0",
        "CRAP empeoró: m.was_fine 4.0 → 11.0 (límite 10)",
    ]


def test_a_new_duplicate_pair_fails_and_a_known_one_does_not():
    known = ("a.py: def a():", "b.py: def b():")
    baseline = gate.build_baseline({}, [known])
    assert gate.regressions(baseline, {}, [known]) == []
    new = ("a.py: def a():", "c.py: def c():")
    assert gate.regressions(baseline, {}, [known, new]) == [
        "Duplicación nueva (≥ 0.8): a.py: def a(): ↔ c.py: def c():"
    ]


def test_the_command_writes_the_baseline_then_passes_and_fails_on_a_regression(sources, capsys):
    (sources / ".metrics").mkdir()
    (sources / ".metrics" / "crap.edn").write_text(CRAP_EDN)
    (sources / ".metrics" / "dry.edn").write_text(DRY_EDN)
    baseline = sources / "baseline.json"
    args = ["--root", str(sources), "--baseline", str(baseline)]

    assert gate.main([*args, "--write-baseline"]) == 0
    assert gate.main(args) == 0
    assert "Sin regresiones" in capsys.readouterr().out

    (sources / ".metrics" / "crap.edn").write_text(CRAP_EDN.replace(":crap 1.0}", ":crap 30.0}"))
    assert gate.main(args) == 1
    assert "CRAP empeoró: main.health 1.0 → 30.0" in capsys.readouterr().out


def test_without_a_baseline_it_only_reports(sources, capsys):
    (sources / ".metrics").mkdir()
    (sources / ".metrics" / "crap.edn").write_text(CRAP_EDN)
    (sources / ".metrics" / "dry.edn").write_text(DRY_EDN)
    assert gate.main(["--root", str(sources), "--baseline", str(sources / "no-existe.json")]) == 0
    assert "Sin línea base" in capsys.readouterr().out
