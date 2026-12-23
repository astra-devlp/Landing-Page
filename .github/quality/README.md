# Compuerta de calidad: CRAP y duplicación

El CI mide dos cosas:

- **La complejidad de cada función**, con [crapper](https://github.com/unclebob/crapper). El puntaje es CRAP =
  CC² × (1 − cobertura)³ + CC, donde CC es la complejidad ciclomática.
- **La duplicación**, con [dryer](https://github.com/unclebob/dryer): pares de funciones con estructura parecida,
  con similitud ≥ 0,8.

Los reportes quedan en el artifact `calidad-landing` de cada corrida: `crap.edn`, `dry.edn`, las tablas en texto y
`quality-report.txt`.

`quality_gate.py` compara esos reportes con la línea base `baseline.json`, que está versionada en este directorio. El
CI **falla solo si algo empeora**:

- una función que no está en la línea base y tiene CRAP ≥ 10;
- una función que sí está y sube más de 1 punto, quedando en CRAP ≥ 10. Ese punto absorbe el ruido de la cobertura;
- un par duplicado ≥ 0,8 que no está en la línea base. Cada lado se identifica por el archivo y la primera línea de la
  función, no por el número de línea.

La deuda que ya existía no hace fallar el CI. Para bajarla, divide la función o agrégale pruebas, y vuelve a escribir
la línea base para que el logro quede registrado.

**En este repositorio (TypeScript) se mide sin cobertura** (`--no-coverage`). Las pruebas de Angular corren con
`ng test`, y medir su cobertura exige agregar `@vitest/coverage-v8` a `package.json`, cosa que no se hizo. Sin
cobertura, crapper no da CRAP, y la compuerta usa la complejidad ciclomática, que es el CRAP con 100 % de cobertura.
Una función nueva falla con complejidad ≥ 10.

## Actualizar la línea base

Hazlo cuando una regresión sea aceptada a propósito, o después de reducir deuda. El cambio a `baseline.json` va en el
mismo PR y la revisión lo ve.

```bash
mkdir -p .metrics
crapper --no-coverage src netlify scripts
dryer --threshold 0.8 src netlify scripts
python .github/quality/quality_gate.py --write-baseline
```

Otra opción es descargar el artifact `calidad-landing` de la corrida del CI, copiar `crap.edn` y `dry.edn` a `.metrics/`
y correr la última línea. Conviene hacerlo así si la cobertura en local difiere de la del CI, por ejemplo porque alguna
prueba se salta allá.

Versiones fijas de las herramientas (commits de GitHub): crapper `c757ec7`, dryer `66ff6d2`. Cambiarlas puede mover
los puntajes. Si las cambias, regenera la línea base en el mismo PR.
