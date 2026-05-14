import React, { useState } from 'react';
import ScatterPolar from './components/ScatterPolar';
import LinePolar    from './components/LinePolar';
import BarPolar     from './components/BarPolar';
import './App.css';

// ── Configuración de las tres vistas ───────────────────────────────────────
const CHARTS = [
  {
    id: 'scatter',
    label: 'Dispersión Polar',
    tag: 'scatter_polar',
    icon: '⬤',
    description:
      'Muestra puntos individuales en coordenadas polares. El radio representa la fuerza del viento y el ángulo su dirección. El tamaño de cada punto es proporcional a la frecuencia de ocurrencia.',
    component: <ScatterPolar />,
  },
  {
    id: 'line',
    label: 'Líneas Polar',
    tag: 'line_polar',
    icon: '◈',
    description:
      'Conecta los valores por dirección formando polígonos cerrados para cada nivel de fuerza. Permite comparar la forma de distribución entre intensidades y detectar tendencias cíclicas.',
    component: <LinePolar />,
  },
  {
    id: 'bar',
    label: 'Rosa de los Vientos',
    tag: 'bar_polar',
    icon: '◉',
    description:
      'Estándar meteorológico para representar viento. Las barras apiladas por fuerza se extienden desde el centro; su longitud total refleja la frecuencia acumulada en cada dirección cardinal.',
    component: <BarPolar />,
  },
];

export default function App() {
  const [activeId, setActiveId] = useState('scatter');
  const active = CHARTS.find(c => c.id === activeId);

  return (
    <div className="app">
      {/* ── HEADER ─────────────────────────────────────────────────── */}
      <header className="header">
        <div className="header-top">
          <span className="header-badge">UCOL · FIME · 2026</span>
          <span className="header-subject">Análisis y Visualización de Datos</span>
        </div>
        <h1 className="header-title">
          <span className="title-accent">Wind</span>
          <span className="title-main">Visualizer</span>
        </h1>
        <p className="header-sub">
          Exploración de datos climáticos mediante gráficos polares interactivos con Plotly
        </p>
      </header>

      {/* ── MAIN ───────────────────────────────────────────────────── */}
      <main className="main">

        {/* Sidebar de navegación */}
        <aside className="sidebar">
          <p className="sidebar-label">SELECCIONAR GRÁFICO</p>
          <ul className="chart-list">
            {CHARTS.map((c) => (
              <li key={c.id}>
                <button
                  className={`chart-item ${activeId === c.id ? 'chart-item--active' : ''}`}
                  onClick={() => setActiveId(c.id)}
                >
                  <span className="chart-icon">{c.icon}</span>
                  <span className="chart-labels">
                    <span className="chart-name">{c.label}</span>
                    <code className="chart-tag">{c.tag}()</code>
                  </span>
                  {activeId === c.id && <span className="chart-arrow">›</span>}
                </button>
              </li>
            ))}
          </ul>

          {/* Info panel */}
          <div className="info-panel">
            <p className="info-title">Dataset</p>
            <div className="info-rows">
              <div className="info-row">
                <span className="info-key">fuente</span>
                <span className="info-val">px.data.wind()</span>
              </div>
              <div className="info-row">
                <span className="info-key">filas</span>
                <span className="info-val">96</span>
              </div>
              <div className="info-row">
                <span className="info-key">columnas</span>
                <span className="info-val">direction · strength · frequency</span>
              </div>
              <div className="info-row">
                <span className="info-key">dirs</span>
                <span className="info-val">16 direcciones cardinales</span>
              </div>
              <div className="info-row">
                <span className="info-key">fuerzas</span>
                <span className="info-val">6 niveles (0–6 Beaufort)</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Área del gráfico */}
        <section className="chart-area">
          {/* Cabecera del gráfico activo */}
          <div className="chart-header">
            <div>
              <h2 className="chart-title">
                <span className="chart-title-icon">{active.icon}</span>
                {active.label}
              </h2>
              <code className="chart-fn">{active.tag}(wind_df, r="strength", theta="direction", …)</code>
            </div>
          </div>

          {/* Descripción */}
          <p className="chart-description">{active.description}</p>

          {/* Gráfico */}
          <div className="chart-container">
            {active.component}
          </div>

          {/* Tabs de navegación rápida (bottom) */}
          <div className="chart-tabs">
            {CHARTS.map(c => (
              <button
                key={c.id}
                className={`tab-btn ${activeId === c.id ? 'tab-btn--active' : ''}`}
                onClick={() => setActiveId(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </section>

      </main>

      {/* ── FOOTER ─────────────────────────────────────────────────── */}
      <footer className="footer">
        <span>S13-P3-U4-AC-05 · React + Plotly.js</span>
        <span className="footer-sep">·</span>
        <span>Universidad de Colima — FIME — Ingeniería en Computación Inteligente</span>
      </footer>
    </div>
  );
}
