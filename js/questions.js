// questions.js — 45 preguntas de Python sobre Fórmulas Geométricas (Áreas, Perímetros y Volúmenes)
// Funciones definidas por el usuario (def), operadores matemáticos, módulo math y condicionales (if / elif / else)
// Total: 45 preguntas — 50 puntos

const QUIZ_SECTIONS = [
  {
    "id": 1,
    "name": "Figuras Planas Básicas",
    "abbrev": "Planas",
    "color": "#3B82F6"
  },
  {
    "id": 2,
    "name": "Círculo y Regiones Circulares",
    "abbrev": "Círculo",
    "color": "#8B5CF6"
  },
  {
    "id": 3,
    "name": "Cuerpos Redondos (Vol/Áreas)",
    "abbrev": "Redondos",
    "color": "#10B981"
  },
  {
    "id": 4,
    "name": "Poliedros y Geometría 3D",
    "abbrev": "Poliedros",
    "color": "#EF4444"
  },
  {
    "id": 5,
    "name": "Condicionales y Selección",
    "abbrev": "Selección",
    "color": "#F59E0B"
  },
  {
    "id": 6,
    "name": "Geometría Combinada y Validación",
    "abbrev": "Combinada",
    "color": "#EC4899"
  }
];

const QUIZ_QUESTIONS = [
  {
    "id": 1,
    "section": 1,
    "points": 1,
    "topic": "Cuadrado — Área y Perímetro",
    "question": "Completa la función que calcula el área (a²) y el perímetro (4a) de un cuadrado dado su lado a:",
    "code": "def cuadrado(a):\n    area = a [1] 2\n    perimetro = [2] * a\n    return area, perimetro",
    "blanks": [
      {
        "id": 1,
        "options": [
          "**",
          "*",
          "//",
          "%"
        ],
        "correct": "**"
      },
      {
        "id": 2,
        "options": [
          "4",
          "2",
          "8",
          "a"
        ],
        "correct": "4"
      }
    ]
  },
  {
    "id": 2,
    "section": 1,
    "points": 1,
    "topic": "Rectángulo — Área y Perímetro",
    "question": "Completa la función que calcula el área (b · h) y el perímetro (2b + 2h) de un rectángulo:",
    "code": "def rectangulo(b, h):\n    area = b [1] h\n    perimetro = 2 * b [2] 2 * h\n    return area, perimetro",
    "blanks": [
      {
        "id": 1,
        "options": [
          "*",
          "+",
          "**",
          "/"
        ],
        "correct": "*"
      },
      {
        "id": 2,
        "options": [
          "+",
          "-",
          "*",
          "/"
        ],
        "correct": "+"
      }
    ]
  },
  {
    "id": 3,
    "section": 1,
    "points": 1,
    "topic": "Triángulo Oblicuángulo — Área",
    "question": "Completa la función que calcula el área de un triángulo oblicuángulo con fórmula A = 1/2 · b · h:",
    "code": "def area_triangulo(b, h):\n    area = [1] * b * h\n    return [2]",
    "blanks": [
      {
        "id": 1,
        "options": [
          "0.5",
          "2",
          "0.25",
          "1.5"
        ],
        "correct": "0.5"
      },
      {
        "id": 2,
        "options": [
          "area",
          "b",
          "h",
          "None"
        ],
        "correct": "area"
      }
    ]
  },
  {
    "id": 4,
    "section": 1,
    "points": 1,
    "topic": "Trapecio — Área",
    "question": "Completa la función para calcular el área de un trapecio con fórmula A = 1/2 · (b1 + b2) · h:",
    "code": "def area_trapecio(b1, b2, h):\n    area = 0.5 * ([1] + b2) * [2]\n    return area",
    "blanks": [
      {
        "id": 1,
        "options": [
          "b1",
          "b2",
          "h",
          "2"
        ],
        "correct": "b1"
      },
      {
        "id": 2,
        "options": [
          "h",
          "b1",
          "b2",
          "area"
        ],
        "correct": "h"
      }
    ]
  },
  {
    "id": 5,
    "section": 1,
    "points": 1,
    "topic": "Cuadrado vs Rectángulo — Condicional",
    "question": "Completa la función que determina si la figura es un cuadrado o rectángulo según sus dimensiones:",
    "code": "def tipo_paralelogramo(base, altura):\n    if base [1] altura:\n        return \"Cuadrado de area: \" + str(base ** 2)\n    [2]:\n        return \"Rectangulo de area: \" + str(base * altura)",
    "blanks": [
      {
        "id": 1,
        "options": [
          "==",
          "!=",
          "<=",
          "is not"
        ],
        "correct": "=="
      },
      {
        "id": 2,
        "options": [
          "else",
          "elif",
          "except",
          "default"
        ],
        "correct": "else"
      }
    ]
  },
  {
    "id": 6,
    "section": 1,
    "points": 1,
    "topic": "Trapecio — Perímetro Total",
    "question": "Completa la función que calcula el perímetro sumando las dos bases y los dos lados laterales:",
    "code": "def perimetro_trapecio(b1, b2, lado1, lado2):\n    perimetro = b1 [1] b2 + lado1 + [2]\n    return perimetro",
    "blanks": [
      {
        "id": 1,
        "options": [
          "+",
          "*",
          "-",
          "/"
        ],
        "correct": "+"
      },
      {
        "id": 2,
        "options": [
          "lado2",
          "h",
          "area",
          "0"
        ],
        "correct": "lado2"
      }
    ]
  },
  {
    "id": 7,
    "section": 1,
    "points": 1,
    "topic": "Triángulo — Validación con Condicional",
    "question": "Completa la función que valida si la base o la altura son no positivas antes de calcular el área:",
    "code": "def area_triangulo_seguro(b, h):\n    if b <= 0 [1] h <= 0:\n        return [2]\n    return 0.5 * b * h",
    "blanks": [
      {
        "id": 1,
        "options": [
          "or",
          "and",
          "not",
          "in"
        ],
        "correct": "or"
      },
      {
        "id": 2,
        "options": [
          "None",
          "0",
          "True",
          "-1"
        ],
        "correct": "None"
      }
    ]
  },
  {
    "id": 8,
    "section": 1,
    "points": 1,
    "topic": "Comparador de Áreas Planas",
    "question": "Completa la función que compara el área de un cuadrado con el área de un rectángulo:",
    "code": "def comparar_cuadrado_rectangulo(lado, b, h):\n    area_c = lado ** 2\n    area_r = b * h\n    if area_c [1] area_r:\n        return \"Cuadrado es mayor\"\n    elif area_c < area_r:\n        return \"Rectangulo es mayor\"\n    else:\n        return \"[2]\"",
    "blanks": [
      {
        "id": 1,
        "options": [
          ">",
          "<",
          "==",
          "!="
        ],
        "correct": ">"
      },
      {
        "id": 2,
        "options": [
          "Areas iguales",
          "Error",
          "Cuadrado",
          "Rectangulo"
        ],
        "correct": "Areas iguales"
      }
    ]
  },
  {
    "id": 9,
    "section": 2,
    "points": 1,
    "topic": "Círculo — Área y Longitud",
    "question": "Completa la función para calcular el área (πr²) y longitud (2πr) de una circunferencia:",
    "code": "import math\n\ndef circulo(r):\n    area = math.pi * (r [1] 2)\n    longitud = 2 * [2] * r\n    return area, longitud",
    "blanks": [
      {
        "id": 1,
        "options": [
          "**",
          "*",
          "//",
          "%"
        ],
        "correct": "**"
      },
      {
        "id": 2,
        "options": [
          "math.pi",
          "math.e",
          "math.tau",
          "math.cos"
        ],
        "correct": "math.pi"
      }
    ]
  },
  {
    "id": 10,
    "section": 2,
    "points": 1,
    "topic": "Semicírculo — Área",
    "question": "Completa la función que calcula el área de un semicírculo A = 1/2 · π · r²:",
    "code": "import math\n\ndef area_semicirculo(r):\n    area = 0.5 * math.pi * ([1] ** [2])\n    return area",
    "blanks": [
      {
        "id": 1,
        "options": [
          "r",
          "math.pi",
          "2",
          "d"
        ],
        "correct": "r"
      },
      {
        "id": 2,
        "options": [
          "2",
          "3",
          "0.5",
          "1"
        ],
        "correct": "2"
      }
    ]
  },
  {
    "id": 11,
    "section": 2,
    "points": 1,
    "topic": "Sector Circular — Área y Longitud",
    "question": "Completa la función que calcula el área (1/2 · r² · θ) y longitud de arco (r · θ) en radianes:",
    "code": "def sector_circular(r, theta):\n    area = 0.5 * (r ** 2) * [1]\n    longitud = r * [2]\n    return area, longitud",
    "blanks": [
      {
        "id": 1,
        "options": [
          "theta",
          "math.pi",
          "2",
          "r"
        ],
        "correct": "theta"
      },
      {
        "id": 2,
        "options": [
          "theta",
          "area",
          "2",
          "0.5"
        ],
        "correct": "theta"
      }
    ]
  },
  {
    "id": 12,
    "section": 2,
    "points": 1,
    "topic": "Segmento Circular — Área",
    "question": "Completa la función que calcula el área del segmento circular A = 1/2 · r² · (θ - sin(θ)):",
    "code": "import math\n\ndef area_segmento_circular(r, theta):\n    area = 0.5 * (r ** 2) * (theta [1] math.[2](theta))\n    return area",
    "blanks": [
      {
        "id": 1,
        "options": [
          "-",
          "+",
          "*",
          "/"
        ],
        "correct": "-"
      },
      {
        "id": 2,
        "options": [
          "sin",
          "cos",
          "tan",
          "asin"
        ],
        "correct": "sin"
      }
    ]
  },
  {
    "id": 13,
    "section": 2,
    "points": 1,
    "topic": "Elipse Completa — Área",
    "question": "Completa la función que calcula el área de una elipse con semiejes a y b (A = π · a · b):",
    "code": "import math\n\ndef area_elipse(a, b):\n    area = math.[1] * a * [2]\n    return area",
    "blanks": [
      {
        "id": 1,
        "options": [
          "pi",
          "e",
          "sqrt",
          "radians"
        ],
        "correct": "pi"
      },
      {
        "id": 2,
        "options": [
          "b",
          "2",
          "a",
          "math.pi"
        ],
        "correct": "b"
      }
    ]
  },
  {
    "id": 14,
    "section": 2,
    "points": 1,
    "topic": "Anillo Circular (Corona) — Área",
    "question": "Completa la función que calcula el área del anillo circular A = π · (R² - r²) validando que R > r:",
    "code": "import math\n\ndef area_anillo_circular(R, r):\n    if R <= r:\n        return \"El radio exterior R debe ser [1] que r\"\n    area = math.pi * ([2] ** 2 - r ** 2)\n    return area",
    "blanks": [
      {
        "id": 1,
        "options": [
          "mayor",
          "menor",
          "igual",
          "nulo"
        ],
        "correct": "mayor"
      },
      {
        "id": 2,
        "options": [
          "R",
          "r",
          "2",
          "math.pi"
        ],
        "correct": "R"
      }
    ]
  },
  {
    "id": 15,
    "section": 2,
    "points": 1,
    "topic": "Sector Circular — Grados a Radianes",
    "question": "Completa la función que convierte el ángulo de grados a radianes con math.radians:",
    "code": "import math\n\ndef area_sector_grados(r, grados):\n    theta = math.[1](grados)\n    area = 0.5 * (r ** 2) * [2]\n    return area",
    "blanks": [
      {
        "id": 1,
        "options": [
          "radians",
          "degrees",
          "sin",
          "pi"
        ],
        "correct": "radians"
      },
      {
        "id": 2,
        "options": [
          "theta",
          "grados",
          "r",
          "2"
        ],
        "correct": "theta"
      }
    ]
  },
  {
    "id": 16,
    "section": 2,
    "points": 1,
    "topic": "Clasificador de Región Circular por Ángulo",
    "question": "Completa la función que usa condicionales para clasificar si es círculo, semicírculo o sector general:",
    "code": "import math\n\ndef clasificar_region_circular(r, theta):\n    if theta == 2 * math.pi:\n        return math.pi * (r ** 2)\n    [1] theta == math.pi:\n        return 0.5 * math.pi * (r ** 2)\n    else:\n        return 0.5 * (r ** 2) * [2]",
    "blanks": [
      {
        "id": 1,
        "options": [
          "elif",
          "if",
          "else",
          "while"
        ],
        "correct": "elif"
      },
      {
        "id": 2,
        "options": [
          "theta",
          "math.pi",
          "r",
          "2"
        ],
        "correct": "theta"
      }
    ]
  },
  {
    "id": 17,
    "section": 3,
    "points": 1,
    "topic": "Cono — Volumen",
    "question": "Completa la función que calcula el volumen de un cono circular V = 1/3 · π · r² · h:",
    "code": "import math\n\ndef volumen_cono(r, h):\n    volumen = (1 / [1]) * math.pi * (r ** 2) * [2]\n    return volumen",
    "blanks": [
      {
        "id": 1,
        "options": [
          "3",
          "2",
          "4",
          "6"
        ],
        "correct": "3"
      },
      {
        "id": 2,
        "options": [
          "h",
          "r",
          "math.pi",
          "3"
        ],
        "correct": "h"
      }
    ]
  },
  {
    "id": 18,
    "section": 3,
    "points": 1,
    "topic": "Cono — Área Lateral con Generatriz",
    "question": "Completa la función para calcular el área lateral Alateral = π · r · √(r² + h²):",
    "code": "import math\n\ndef area_lateral_cono(r, h):\n    generatriz = math.sqrt(r ** 2 [1] h ** 2)\n    area_lat = math.pi * r * [2]\n    return area_lat",
    "blanks": [
      {
        "id": 1,
        "options": [
          "+",
          "-",
          "*",
          "/"
        ],
        "correct": "+"
      },
      {
        "id": 2,
        "options": [
          "generatriz",
          "h",
          "r",
          "math.pi"
        ],
        "correct": "generatriz"
      }
    ]
  },
  {
    "id": 19,
    "section": 3,
    "points": 1,
    "topic": "Cilindro Completo — Volumen y Área Lateral",
    "question": "Completa la función que calcula el volumen (πr²h) y área lateral (2πrh) de un cilindro:",
    "code": "import math\n\ndef cilindro(r, h):\n    vol = math.pi * (r ** [1]) * h\n    area_lat = [2] * math.pi * r * h\n    return vol, area_lat",
    "blanks": [
      {
        "id": 1,
        "options": [
          "2",
          "3",
          "1",
          "0.5"
        ],
        "correct": "2"
      },
      {
        "id": 2,
        "options": [
          "2",
          "3",
          "4",
          "1"
        ],
        "correct": "2"
      }
    ]
  },
  {
    "id": 20,
    "section": 3,
    "points": 1,
    "topic": "Esfera Completa — Volumen y Área Superficial",
    "question": "Completa la función que calcula el volumen (4/3 · πr³) y área superficial (4πr²) de una esfera:",
    "code": "import math\n\ndef esfera(r):\n    volumen = ([1] / 3) * math.pi * (r ** [2])\n    area_sup = 4 * math.pi * (r ** 2)\n    return volumen, area_sup",
    "blanks": [
      {
        "id": 1,
        "options": [
          "4",
          "3",
          "2",
          "1"
        ],
        "correct": "4"
      },
      {
        "id": 2,
        "options": [
          "3",
          "2",
          "4",
          "1"
        ],
        "correct": "3"
      }
    ]
  },
  {
    "id": 21,
    "section": 3,
    "points": 1,
    "topic": "Semiesfera — Volumen",
    "question": "Completa la función que calcula el volumen de una semiesfera con fórmula V = 2/3 · π · r³:",
    "code": "import math\n\ndef volumen_semiesfera(r):\n    volumen = ([1] / 3) * math.pi * (r ** [2])\n    return volumen",
    "blanks": [
      {
        "id": 1,
        "options": [
          "2",
          "4",
          "1",
          "3"
        ],
        "correct": "2"
      },
      {
        "id": 2,
        "options": [
          "3",
          "2",
          "1",
          "4"
        ],
        "correct": "3"
      }
    ]
  },
  {
    "id": 22,
    "section": 3,
    "points": 1,
    "topic": "Relación de Volúmenes: Cilindro vs Cono",
    "question": "Completa la función que verifica si un cilindro tiene 3 veces el volumen de un cono de igual base y altura:",
    "code": "def razon_cilindro_cono(v_cilindro, v_cono):\n    razon = v_cilindro [1] v_cono\n    if round(razon) == [2]:\n        return \"El cilindro tiene exactamente 3 veces el volumen del cono\"\n    return \"Dimensiones no coinciden\"",
    "blanks": [
      {
        "id": 1,
        "options": [
          "/",
          "*",
          "//",
          "%"
        ],
        "correct": "/"
      },
      {
        "id": 2,
        "options": [
          "3",
          "2",
          "4",
          "1"
        ],
        "correct": "3"
      }
    ]
  },
  {
    "id": 23,
    "section": 3,
    "points": 1,
    "topic": "Cilindro Cerrado — Área Superficial Total",
    "question": "Completa la función que calcula el área total sumando el área lateral más las 2 bases circulares:",
    "code": "import math\n\ndef area_total_cilindro(r, h):\n    area_base = math.pi * (r ** 2)\n    area_lat = 2 * math.pi * r * h\n    area_total = area_lat + [1] * [2]\n    return area_total",
    "blanks": [
      {
        "id": 1,
        "options": [
          "2",
          "1",
          "4",
          "3"
        ],
        "correct": "2"
      },
      {
        "id": 2,
        "options": [
          "area_base",
          "area_lat",
          "h",
          "r"
        ],
        "correct": "area_base"
      }
    ]
  },
  {
    "id": 24,
    "section": 3,
    "points": 1,
    "topic": "Cuerpo Esférico — Selección con Condicional",
    "question": "Completa la función que evalúa si calcular el volumen de una esfera completa o una semiesfera:",
    "code": "import math\n\ndef volumen_cuerpo_esferico(r, tipo):\n    if tipo == \"completa\":\n        return (4 / 3) * math.pi * (r ** 3)\n    elif tipo [1] \"semiesfera\":\n        return (2 / 3) * math.pi * (r ** 3)\n    [2]:\n        return \"Tipo no reconocido\"",
    "blanks": [
      {
        "id": 1,
        "options": [
          "==",
          "!=",
          "in",
          "is"
        ],
        "correct": "=="
      },
      {
        "id": 2,
        "options": [
          "else",
          "elif",
          "finally",
          "except"
        ],
        "correct": "else"
      }
    ]
  },
  {
    "id": 25,
    "section": 4,
    "points": 1,
    "topic": "Cubo Completo — Volumen y Área Superficial",
    "question": "Completa la función que calcula el volumen (a³) y área superficial (6a²) de un cubo de arista a:",
    "code": "def cubo(a):\n    volumen = a [1] 3\n    area_superficial = [2] * (a ** 2)\n    return volumen, area_superficial",
    "blanks": [
      {
        "id": 1,
        "options": [
          "**",
          "*",
          "//",
          "%"
        ],
        "correct": "**"
      },
      {
        "id": 2,
        "options": [
          "6",
          "4",
          "8",
          "12"
        ],
        "correct": "6"
      }
    ]
  },
  {
    "id": 26,
    "section": 4,
    "points": 1,
    "topic": "Caja Rectangular — Volumen y Perímetro de Aristas",
    "question": "Completa la función que calcula el volumen (a·b·c) y la suma total de las 12 aristas (4a + 4b + 4c):",
    "code": "def caja_rectangular(a, b, c):\n    volumen = a * b * [1]\n    perimetro_aristas = [2] * a + 4 * b + 4 * c\n    return volumen, perimetro_aristas",
    "blanks": [
      {
        "id": 1,
        "options": [
          "c",
          "a",
          "b",
          "2"
        ],
        "correct": "c"
      },
      {
        "id": 2,
        "options": [
          "4",
          "2",
          "6",
          "8"
        ],
        "correct": "4"
      }
    ]
  },
  {
    "id": 27,
    "section": 4,
    "points": 1,
    "topic": "Caja Rectangular — Área Superficial Total",
    "question": "Completa la función que calcula el área superficial total de la caja Alateral = 2ab + 2bc + 2ac:",
    "code": "def area_superficie_caja(a, b, c):\n    area = 2 * (a * b [1] b * c + a * [2])\n    return area",
    "blanks": [
      {
        "id": 1,
        "options": [
          "+",
          "*",
          "-",
          "/"
        ],
        "correct": "+"
      },
      {
        "id": 2,
        "options": [
          "c",
          "b",
          "a",
          "2"
        ],
        "correct": "c"
      }
    ]
  },
  {
    "id": 28,
    "section": 4,
    "points": 1,
    "topic": "Cono Truncado — Volumen",
    "question": "Completa la función que calcula el volumen del cono truncado V = 1/3 · π · h · (r1² + r2² + r1·r2):",
    "code": "import math\n\ndef volumen_cono_truncado(r1, r2, h):\n    termino = (r1 ** 2) + (r2 ** 2) [1] (r1 * r2)\n    volumen = (1 / 3) * math.pi * h * [2]\n    return volumen",
    "blanks": [
      {
        "id": 1,
        "options": [
          "+",
          "-",
          "*",
          "/"
        ],
        "correct": "+"
      },
      {
        "id": 2,
        "options": [
          "termino",
          "h",
          "r1",
          "r2"
        ],
        "correct": "termino"
      }
    ]
  },
  {
    "id": 29,
    "section": 4,
    "points": 1,
    "topic": "Cono Truncado — Área Lateral",
    "question": "Completa la función para calcular el área lateral Alateral = π · (r1 + r2) · √((r1 - r2)² + h²):",
    "code": "import math\n\ndef area_lateral_cono_truncado(r1, r2, h):\n    inclinacion = math.sqrt(([1] - r2) ** 2 + h ** 2)\n    area_lat = math.pi * (r1 + r2) * [2]\n    return area_lat",
    "blanks": [
      {
        "id": 1,
        "options": [
          "r1",
          "h",
          "r2",
          "2"
        ],
        "correct": "r1"
      },
      {
        "id": 2,
        "options": [
          "inclinacion",
          "h",
          "r1",
          "r2"
        ],
        "correct": "inclinacion"
      }
    ]
  },
  {
    "id": 30,
    "section": 4,
    "points": 1,
    "topic": "Casco Esférico — Fórmula con Radio y Altura",
    "question": "Completa la función para calcular el volumen del casco esférico V = (π · h² / 3) · (3r - h):",
    "code": "import math\n\ndef volumen_casco_esferico_r(r, h):\n    volumen = (math.pi * (h ** [1]) / 3) * (3 * [2] - h)\n    return volumen",
    "blanks": [
      {
        "id": 1,
        "options": [
          "2",
          "3",
          "1",
          "4"
        ],
        "correct": "2"
      },
      {
        "id": 2,
        "options": [
          "r",
          "h",
          "3",
          "math.pi"
        ],
        "correct": "r"
      }
    ]
  },
  {
    "id": 31,
    "section": 4,
    "points": 1,
    "topic": "Casco Esférico — Fórmula con Base y Altura",
    "question": "Completa la función para calcular el volumen del casco esférico V = (π · h / 6) · (3a² + h²):",
    "code": "import math\n\ndef volumen_casco_esferico_a(a, h):\n    volumen = (math.pi * h / [1]) * (3 * (a ** 2) [2] h ** 2)\n    return volumen",
    "blanks": [
      {
        "id": 1,
        "options": [
          "6",
          "3",
          "2",
          "4"
        ],
        "correct": "6"
      },
      {
        "id": 2,
        "options": [
          "+",
          "-",
          "*",
          "/"
        ],
        "correct": "+"
      }
    ]
  },
  {
    "id": 32,
    "section": 5,
    "points": 1,
    "topic": "Menú Selector de Áreas Planas",
    "question": "Completa la función que selecciona y calcula el área según el nombre de la figura recibida:",
    "code": "import math\n\ndef calcular_area_plana(figura, d1, d2=0):\n    if figura == \"cuadrado\":\n        return d1 ** 2\n    elif figura == \"rectangulo\":\n        return d1 [1] d2\n    elif figura == \"circulo\":\n        return math.pi * (d1 ** 2)\n    [2]:\n        return \"Figura no valida\"",
    "blanks": [
      {
        "id": 1,
        "options": [
          "*",
          "+",
          "**",
          "/"
        ],
        "correct": "*"
      },
      {
        "id": 2,
        "options": [
          "else",
          "elif",
          "except",
          "default"
        ],
        "correct": "else"
      }
    ]
  },
  {
    "id": 33,
    "section": 5,
    "points": 1,
    "topic": "Validador de Dimensiones Positivas",
    "question": "Completa la función que usa condicionales para validar que la base y altura de un rectángulo sean positivas:",
    "code": "def rectangulo_valido(b, h):\n    [1] b > 0 and h > 0:\n        return b * h\n    else:\n        [2] \"Las dimensiones deben ser mayores a cero\"",
    "blanks": [
      {
        "id": 1,
        "options": [
          "if",
          "while",
          "for",
          "def"
        ],
        "correct": "if"
      },
      {
        "id": 2,
        "options": [
          "return",
          "print",
          "break",
          "yield"
        ],
        "correct": "return"
      }
    ]
  },
  {
    "id": 34,
    "section": 5,
    "points": 1,
    "topic": "Selector de Volúmenes Cilíndricos y Cónicos",
    "question": "Completa la función que devuelve el volumen de un cilindro, cono o esfera según el tipo:",
    "code": "import math\n\ndef selector_volumen(tipo, r, h=0):\n    if tipo == \"cilindro\":\n        return math.pi * (r ** 2) * h\n    elif tipo == \"cono\":\n        return (1 / 3) * math.pi * (r ** 2) * h\n    elif tipo [1] \"esfera\":\n        return (4 / 3) * math.pi * (r ** [2])\n    return 0",
    "blanks": [
      {
        "id": 1,
        "options": [
          "==",
          "!=",
          "in",
          "is"
        ],
        "correct": "=="
      },
      {
        "id": 2,
        "options": [
          "3",
          "2",
          "1",
          "4"
        ],
        "correct": "3"
      }
    ]
  },
  {
    "id": 35,
    "section": 5,
    "points": 1,
    "topic": "Clasificador de Triángulos por sus Lados",
    "question": "Completa la función que clasifica un triángulo en Equilátero, Isósceles o Escaleno con operadores lógicos:",
    "code": "def tipo_triangulo(a, b, c):\n    if a == b [1] b == c:\n        return \"Equilatero\"\n    elif a == b or b == c [2] a == c:\n        return \"Isosceles\"\n    else:\n        return \"Escaleno\"",
    "blanks": [
      {
        "id": 1,
        "options": [
          "and",
          "or",
          "not",
          "in"
        ],
        "correct": "and"
      },
      {
        "id": 2,
        "options": [
          "or",
          "and",
          "not",
          "is"
        ],
        "correct": "or"
      }
    ]
  },
  {
    "id": 36,
    "section": 5,
    "points": 1,
    "topic": "Corona Circular con Validación R > r",
    "question": "Completa la función que calcula el área de una corona circular validando la consistencia de los radios:",
    "code": "import math\n\ndef corona_circular_segura(R, r):\n    if R [1] r:\n        return math.pi * (R ** 2 - r ** 2)\n    elif R == r:\n        return 0\n    else:\n        return \"[2]\"",
    "blanks": [
      {
        "id": 1,
        "options": [
          ">",
          "<",
          "==",
          "<="
        ],
        "correct": ">"
      },
      {
        "id": 2,
        "options": [
          "Radio exterior menor que interior",
          "Radio correcto",
          "Infinito",
          "Corona valida"
        ],
        "correct": "Radio exterior menor que interior"
      }
    ]
  },
  {
    "id": 37,
    "section": 5,
    "points": 1,
    "topic": "Comparador de Volúmenes: Cubo vs Caja",
    "question": "Completa la función que compara el volumen de un cubo con el de una caja rectangular:",
    "code": "def comparar_cubo_caja(lado, a, b, c):\n    v_cubo = lado ** 3\n    v_caja = a * b * c\n    if v_cubo > v_caja:\n        return \"[1]\"\n    elif v_caja > v_cubo:\n        return \"Caja mayor\"\n    else:\n        return \"[2]\"",
    "blanks": [
      {
        "id": 1,
        "options": [
          "Cubo mayor",
          "Caja mayor",
          "Iguales",
          "Error"
        ],
        "correct": "Cubo mayor"
      },
      {
        "id": 2,
        "options": [
          "Volumenes iguales",
          "Cubo mayor",
          "Caja mayor",
          "Incomparable"
        ],
        "correct": "Volumenes iguales"
      }
    ]
  },
  {
    "id": 38,
    "section": 5,
    "points": 2,
    "topic": "Selector Maestro de Cuerpos 3D",
    "question": "Completa la función de menú maestro que calcula el volumen para 5 cuerpos geométricos distintos:",
    "code": "import math\n\ndef volumen_cuerpo(nombre, p1, p2=0, p3=0):\n    if nombre == \"cubo\":\n        return p1 [1] 3\n    elif nombre == \"esfera\":\n        return (4 / 3) * math.pi * (p1 ** 3)\n    elif nombre == \"cilindro\":\n        return math.pi * (p1 ** 2) * p2\n    elif nombre == \"cono\":\n        return (1 / 3) * math.pi * (p1 ** 2) * p2\n    elif nombre [2] \"caja\":\n        return p1 * p2 * [3]\n    else:\n        return [4]",
    "blanks": [
      {
        "id": 1,
        "options": [
          "**",
          "*",
          "//",
          "%"
        ],
        "correct": "**"
      },
      {
        "id": 2,
        "options": [
          "==",
          "!=",
          "is",
          "in"
        ],
        "correct": "=="
      },
      {
        "id": 3,
        "options": [
          "p3",
          "p1",
          "p2",
          "math.pi"
        ],
        "correct": "p3"
      },
      {
        "id": 4,
        "options": [
          "None",
          "0",
          "True",
          "-1"
        ],
        "correct": "None"
      }
    ]
  },
  {
    "id": 39,
    "section": 6,
    "points": 1,
    "topic": "Silo de Granos — Cilindro + Semiesfera",
    "question": "Completa la función que calcula el volumen total de un silo formado por un cuerpo cilíndrico y techo semiesférico:",
    "code": "import math\n\ndef volumen_silo(r, h):\n    v_cilindro = math.pi * (r ** 2) * [1]\n    v_semiesfera = (2 / 3) * math.pi * (r ** [2])\n    return v_cilindro + v_semiesfera",
    "blanks": [
      {
        "id": 1,
        "options": [
          "h",
          "r",
          "2",
          "3"
        ],
        "correct": "h"
      },
      {
        "id": 2,
        "options": [
          "3",
          "2",
          "1",
          "4"
        ],
        "correct": "3"
      }
    ]
  },
  {
    "id": 40,
    "section": 6,
    "points": 1,
    "topic": "Cono de Helado — Cono + Semiesfera",
    "question": "Completa la función que combina el volumen de un cono y una bola semiesférica encima de él:",
    "code": "import math\n\ndef volumen_cono_helado(r, h):\n    v_cono = (1 / 3) * math.pi * (r ** 2) * h\n    v_semiesfera = ([1] / 3) * math.pi * (r ** 3)\n    volumen_total = v_cono [2] v_semiesfera\n    return volumen_total",
    "blanks": [
      {
        "id": 1,
        "options": [
          "2",
          "4",
          "1",
          "3"
        ],
        "correct": "2"
      },
      {
        "id": 2,
        "options": [
          "+",
          "-",
          "*",
          "/"
        ],
        "correct": "+"
      }
    ]
  },
  {
    "id": 41,
    "section": 6,
    "points": 1,
    "topic": "Cubo Perforado — Volumen Remanente",
    "question": "Completa la función que resta el volumen de un cilindro perforado al volumen de un cubo:",
    "code": "import math\n\ndef cubo_perforado(lado, r):\n    v_cubo = lado ** 3\n    if 2 * r > lado:\n        return \"El diametro supera el lado del cubo\"\n    v_cilindro = math.pi * (r [1] 2) * lado\n    return v_cubo [2] v_cilindro",
    "blanks": [
      {
        "id": 1,
        "options": [
          "**",
          "*",
          "//",
          "%"
        ],
        "correct": "**"
      },
      {
        "id": 2,
        "options": [
          "-",
          "+",
          "*",
          "/"
        ],
        "correct": "-"
      }
    ]
  },
  {
    "id": 42,
    "section": 6,
    "points": 2,
    "topic": "Esfera Inscrita en un Cubo — Razón y Espacio Vacío",
    "question": "Completa la función que calcula el volumen vacío y el porcentaje ocupado por una esfera inscrita en un cubo:",
    "code": "import math\n\ndef espacio_vacio_cubo_esfera(r):\n    lado = [1] * r\n    v_cubo = lado ** [2]\n    v_esfera = (4 / 3) * math.pi * (r ** 3)\n    v_vacio = v_cubo [3] v_esfera\n    porcentaje_ocupado = (v_esfera / v_cubo) * [4]\n    return v_vacio, porcentaje_ocupado",
    "blanks": [
      {
        "id": 1,
        "options": [
          "2",
          "4",
          "0.5",
          "1"
        ],
        "correct": "2"
      },
      {
        "id": 2,
        "options": [
          "3",
          "2",
          "1",
          "4"
        ],
        "correct": "3"
      },
      {
        "id": 3,
        "options": [
          "-",
          "+",
          "*",
          "/"
        ],
        "correct": "-"
      },
      {
        "id": 4,
        "options": [
          "100",
          "50",
          "10",
          "1"
        ],
        "correct": "100"
      }
    ]
  },
  {
    "id": 43,
    "section": 6,
    "points": 2,
    "topic": "Casco Esférico con Validación Geométrica",
    "question": "Completa la función que valida los límites físicos del casco esférico (0 < h ≤ 2r) antes de calcular:",
    "code": "import math\n\ndef calcular_casco_seguro(r, h):\n    if h <= 0 [1] r <= 0:\n        return \"Parametros invalidos\"\n    [2] h > 2 * r:\n        return \"La altura h no puede exceder el diametro 2r\"\n    else:\n        vol = (math.pi * (h ** [3]) / 3) * (3 * r [4] h)\n        return vol",
    "blanks": [
      {
        "id": 1,
        "options": [
          "or",
          "and",
          "not",
          "in"
        ],
        "correct": "or"
      },
      {
        "id": 2,
        "options": [
          "elif",
          "if",
          "else",
          "while"
        ],
        "correct": "elif"
      },
      {
        "id": 3,
        "options": [
          "2",
          "3",
          "1",
          "4"
        ],
        "correct": "2"
      },
      {
        "id": 4,
        "options": [
          "-",
          "+",
          "*",
          "/"
        ],
        "correct": "-"
      }
    ]
  },
  {
    "id": 44,
    "section": 6,
    "points": 2,
    "topic": "Comparador de Tres Figuras Planas por Área",
    "question": "Completa la función que compara el área de un cuadrado, rectángulo y círculo devolviendo la de mayor valor:",
    "code": "import math\n\ndef figura_mayor_area(lado_c, b_r, h_r, r_cir):\n    a_cuadrado = lado_c ** [1]\n    a_rectangulo = b_r * h_r\n    a_circulo = math.pi * (r_cir ** 2)\n    if a_cuadrado >= a_rectangulo [2] a_cuadrado >= a_circulo:\n        return \"Cuadrado\", a_cuadrado\n    elif a_rectangulo >= a_cuadrado and a_rectangulo >= a_circulo:\n        [3] \"Rectangulo\", a_rectangulo\n    else:\n        return \"[4]\", a_circulo",
    "blanks": [
      {
        "id": 1,
        "options": [
          "2",
          "3",
          "1",
          "0.5"
        ],
        "correct": "2"
      },
      {
        "id": 2,
        "options": [
          "and",
          "or",
          "not",
          "is"
        ],
        "correct": "and"
      },
      {
        "id": 3,
        "options": [
          "return",
          "print",
          "yield",
          "pass"
        ],
        "correct": "return"
      },
      {
        "id": 4,
        "options": [
          "Circulo",
          "Elipse",
          "Trapecio",
          "Cubo"
        ],
        "correct": "Circulo"
      }
    ]
  },
  {
    "id": 45,
    "section": 6,
    "points": 2,
    "topic": "Reporte Geométrico Completo de Sólido 3D",
    "question": "Completa la función que genera un reporte con diccionario conteniendo volumen y área según el cuerpo:",
    "code": "import math\n\ndef reporte_solido(tipo, radio, altura=0):\n    if tipo == \"cilindro\":\n        vol = math.pi * (radio ** 2) * altura\n        area_lat = [1] * math.pi * radio * altura\n        return {\"volumen\": vol, \"area_lateral\": area_lat}\n    elif tipo == \"cono\":\n        vol = (1 / 3) * math.pi * (radio ** 2) * altura\n        area_lat = math.pi * radio * math.sqrt(radio ** 2 + altura ** [2])\n        return {\"volumen\": vol, \"area_lateral\": area_lat}\n    [3] tipo == \"esfera\":\n        vol = (4 / 3) * math.pi * (radio ** 3)\n        area_sup = [4] * math.pi * (radio ** 2)\n        return {\"volumen\": vol, \"area_superficial\": area_sup}\n    else:\n        return None",
    "blanks": [
      {
        "id": 1,
        "options": [
          "2",
          "3",
          "4",
          "1"
        ],
        "correct": "2"
      },
      {
        "id": 2,
        "options": [
          "2",
          "3",
          "1",
          "0.5"
        ],
        "correct": "2"
      },
      {
        "id": 3,
        "options": [
          "elif",
          "if",
          "else",
          "while"
        ],
        "correct": "elif"
      },
      {
        "id": 4,
        "options": [
          "4",
          "2",
          "3",
          "6"
        ],
        "correct": "4"
      }
    ]
  }
];
