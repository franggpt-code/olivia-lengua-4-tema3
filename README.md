# 📖 Lengua Castellana 4.º de Primaria · Tema 3: «Prefijos, Palabras Llanas y Demostrativos» (v2.0)

Aplicación web interactiva, pedagógica y lúdica diseñada especialmente para **Olivia (4.º de Educación Primaria)** para repasar, comprender a fondo los conceptos y sacar un 10 en el control de Lengua Castellana sobre el **Tema 3** (Colección *CLAVES · Construyendo Mundos*, Grazalema–Santillana).

Basada conceptualmente en el libro y en los controles de evaluación (Modelo A y Modelo B, pp. 29–36), pero con **lecturas originales, personajes propios (la comadreja Gala, el erizo Simón, el castor Tomás, Olivia, Lucas, Mateo y Valentina) y ejercicios activos sin pistas chivatas** para entrenar la comprensión real.

---

## 🌟 Características y Módulos Principales (7 Vistas Estándar)

1. **🏠 Inicio (Home):**
   - Hero banner de alto contraste (**WCAG AAA**) en paleta cálida ámbar/naranja/índigo.
   - Barra de progreso general, medallas coleccionables y contador de estrellas ⭐ acumulables persistido en `localStorage`.

2. **🎯 Misiones Didácticas (5 Misiones × 5 Retos = 25 Desafíos Variados):**
   - Alterna razonamiento (`multiple_choice`), escritura con pista desplegable (`input`), caza de palabras (`tap_words`), corrección de tildes en cuadrícula (`accent_grid`) y en párrafo (`accent_text`), y clasificación por filas (`classify_row`).
   - **Misión 1:** Detectives del Prefijo (`des-`, `in-`, `sub-`, `re-`, `pre-`).
   - **Misión 2:** El Cazador de Trampas y Variantes (`in-` / `im-` / `i-`).
   - **Misión 3:** El Guardián de las Palabras Llanas y la Trampa de `examen`.
   - **Misión 4:** Exploradores de los Demostrativos (3 distancias y formas neutras).
   - **Misión 5:** Obras Narrativas y el Gran Anuncio.

3. **🏆 Simulador de Examen:**
   - **Prueba A (Caso Competencial — «La Brújula Submarina del Valle»):** Lectura accesible en todo el examen (panel plegable con locución), caza de prefijos, corrección de tildes en párrafo real, regla formal de llanas, análisis morfológico de demostrativos, lista abierta de 3 obras narrativas y redacción de un anuncio publicitario.
   - **Prueba B (Control de Saberes Básicos y Preguntas Trampa):** Producción abierta de 6 palabras con `sub-`, `des-`, `re-` (validador morfológico que rechaza trampas y duplicados), antónimos con `in-/im-/i-` sin pistas chivatas, cuadrícula de 12 llanas sin tilde previa, demostrativos por análisis y clasificación de géneros literarios.
   - Corrección inteligente y tolerante (tildes, mayúsculas, puntuación) con puntuación parcial equitativa, informe pregunta a pregunta y enlace al Diploma.

4. **⚡ Desafío Express (Test Infinito):**
   - Banco de **24 preguntas rápidas** con barajado aleatorio Fisher-Yates de las 4 opciones en cada ronda y contador de racha.

5. **🕹️ Arcade Contrarreloj (45 Segundos):**
   - **Modo 1:** *¿Prefijo Real o Trampa?* (24 palabras).
   - **Modo 2:** *¿Lleva Tilde o No? (Llanas)* — palabras mostradas **sin tilde** para entrenar el ojo ortográfico sin pistas visuales.
   - **Modo 3:** *Radar de Distancias (3 Zonas)* — 3 botones reales (**Cercanía**, **Distancia Media** y **Lejanía**).
   - Feedback flash instantáneo, multiplicadores de combo, aviso sonoro en los últimos 5 segundos y récord guardado.

6. **🧪 Explorador y Laboratorio Interactivo:**
   - **Máquina Creadora de Prefijos + Cortador Cazatrampas:** Combina prefijos con raíces y disecciona palabras trampa como *delgado*, *deseo*, *premio* o *reloj*.
   - **Báscula de Palabras Llanas:** Escáner silábico de 10 palabras con filtros y pastillas silábicas destacando la penúltima sílaba.
   - **Radar 3D y Constructor de Demostrativos:** Elige distancia, género y número para ver la oración y su análisis morfológico al instante.
   - **Agencia de Publicidad de Olivia:** 3 plantillas rápidas, selector de iconos, vista previa en cartel y checklist en vivo de los 5 elementos.

7. **📖 Esquemas Visuales y 🎓 Diploma de Honor:**
   - 4 tarjetas esquemáticas con bloque `💡 Truco de examen`.
   - Diploma personalizable con nombre editable (por defecto Olivia), nota persistida, fecha, estrellas e impresión (`window.print()`).

---

## 🛡️ Blindaje Visual y Técnico

- **Cabecera Anti-Superposición:** Header 100% sólido `#ffffff !important;` (`sticky top-0 z-index: 100`).
- **Hero Banner WCAG AAA:** Fondo sólido oscuro con gradiente cálido y contraste probado.
- **Polyfill Completo Tailwind v3 en `css/style.css`:** Respaldo integral sobre `tailwind.min.css` (v2.2.19) para garantizar visibilidad de todos los botones, gradientes, bordes y fondos.
- **Web Audio API + SpeechSynthesis:** Pitidos sintéticos nativos y lectura en voz alta en español sin `.mp3` externos.

---

## 🚀 Cómo Ejecutar en Local

```bash
cd c:\99_CODIGOFUENTE\Personal\Olivia_4\Lengua_Tema3
python -m http.server 3000
```
Abre en tu navegador: `http://localhost:3000`

---

## 🌐 Despliegue

- **Producción Vercel:** `https://olivia-lengua-4-tema3.vercel.app`
- **Repositorio GitHub:** `https://github.com/franggpt-code/olivia-lengua-4-tema3`
