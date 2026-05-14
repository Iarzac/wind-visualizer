import React from 'react';
import Plot from 'react-plotly.js';
import { windData, STRENGTHS } from '../windData';
import styles from './Chart.module.css';

// Colores para cada nivel de strength
const COLORS = ['#00e5ff','#00b4d8','#48cae4','#90e0ef','#ade8f4','#caf0f8'];

const ScatterPolar = () => {
  // Construir una traza por cada nivel de fuerza
  const traces = STRENGTHS.map((s, i) => {
    const subset = windData.filter(d => d.strength === s);
    return {
      type: 'scatterpolar',
      mode: 'markers',
      name: `Fuerza ${s}`,
      r: subset.map(d => d.strength.split('-').map(Number).reduce((a, b) => a + b) / 2),
      theta: subset.map(d => d.direction),
      marker: {
        size: subset.map(d => Math.max(d.frequency * 6, 5)),
        color: COLORS[i],
        opacity: 0.85,
        line: { color: 'rgba(255,255,255,0.15)', width: 1 }
      },
      hovertemplate:
        '<b>Dirección:</b> %{theta}<br>' +
        '<b>Fuerza:</b> ' + s + '<br>' +
        '<b>Freq:</b> %{text}<extra></extra>',
      text: subset.map(d => d.frequency.toFixed(1)),
    };
  });

  const layout = {
    polar: {
      bgcolor: 'rgba(13,21,38,0.8)',
      radialaxis: {
        visible: true,
        tickfont: { color: '#7a94b8', family: 'DM Mono', size: 10 },
        gridcolor: 'rgba(0,229,255,0.1)',
        linecolor: 'rgba(0,229,255,0.2)',
        range: [0, 6],
      },
      angularaxis: {
        tickfont: { color: '#e8f4fd', family: 'DM Mono', size: 11 },
        gridcolor: 'rgba(0,229,255,0.08)',
        linecolor: 'rgba(0,229,255,0.15)',
        direction: 'clockwise',
      },
    },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    font: { color: '#e8f4fd', family: 'Syne' },
    legend: {
      font: { color: '#b0c4de', family: 'DM Mono', size: 11 },
      bgcolor: 'rgba(13,21,38,0.7)',
      bordercolor: 'rgba(0,229,255,0.2)',
      borderwidth: 1,
      x: 1.05,
    },
    margin: { t: 20, b: 20, l: 20, r: 20 },
  };

  return (
    <div className={styles.chartWrapper}>
      <Plot
        data={traces}
        layout={layout}
        config={{ responsive: true, displaylogo: false, modeBarButtonsToRemove: ['toImage'] }}
        style={{ width: '100%', height: '100%' }}
        useResizeHandler
      />
    </div>
  );
};

export default ScatterPolar;
