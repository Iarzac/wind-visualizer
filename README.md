# 🌬️ Wind Visualizer — Datos Climáticos Polares

**S13-P3-U4-AC-05 · Universidad de Colima · FIME · Ingeniería en Computación Inteligente**  
Análisis y Visualización de Datos — 2026

---

## 📌 Descripción

Aplicación React que visualiza el dataset de viento (`px.data.wind()`) de Plotly mediante tres tipos de gráficos polares interactivos:

| Gráfico | Función Plotly | Descripción |
|---|---|---|
| Dispersión Polar | `scatter_polar` | Puntos individuales por dirección y fuerza |
| Líneas Polar | `line_polar` | Polígonos cerrados por nivel de intensidad |
| Rosa de los Vientos | `bar_polar` | Barras apiladas — estándar meteorológico |

---

## 🚀 Instalación y ejecución local

```bash
# Clonar el repositorio
git clone https://github.com/TU_USUARIO/wind-visualizer.git
cd wind-visualizer

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm start
```

La aplicación se abrirá en [http://localhost:3000](http://localhost:3000)

---

## 🏗️ Build para producción

```bash
npm run build
```

---

## 📁 Estructura del proyecto

```
wind-visualizer/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ScatterPolar.jsx   # Gráfico de dispersión polar
│   │   ├── LinePolar.jsx      # Gráfico de líneas polar
│   │   ├── BarPolar.jsx       # Rosa de los vientos
│   │   └── Chart.module.css   # Estilos compartidos
│   ├── windData.js            # Dataset (equivalente a px.data.wind())
│   ├── App.jsx                # Componente principal + navegación
│   ├── App.css                # Estilos del layout
│   ├── index.js               # Entry point
│   └── index.css              # Estilos globales
├── package.json
├── .gitignore
└── README.md
```

---

## 🛠️ Tecnologías

- **React 18** — Biblioteca de UI
- **react-plotly.js** — Wrapper de Plotly para React
- **plotly.js** — Motor de visualización de datos

---

## ☁️ Deploy en Vercel

1. Sube el código a GitHub
2. Ve a [vercel.com](https://vercel.com) e importa el repositorio
3. Vercel detecta automáticamente que es un proyecto Create React App
4. Haz clic en **Deploy** 🚀

---

## 📊 Dataset

El dataset `wind` de Plotly Express contiene 96 registros con tres columnas:

- **`direction`** — Dirección cardinal del viento (16 direcciones: N, NNE, NE … NNW)
- **`strength`** — Nivel de fuerza en escala Beaufort (0-1, 1-2, 2-3, 3-4, 4-5, 5-6)
- **`frequency`** — Frecuencia de ocurrencia de cada combinación

---

*Actividad basada en la práctica S13-P3-U4-AC-04 de visualización con Plotly*
