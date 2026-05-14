import React from 'react';
import Plot from 'react-plotly.js';
import { windData, STRENGTHS, DIRECTIONS } from '../windData';
import styles from './Chart.module.css';

// Plasma_r igual que en Python
const PLASMA_R = ['#f0f921','#fca636','#e16462','#b12a90','#6a00a8','#0d0887'];

const BarPolar = () => {
  const traces = STRENGTHS.map((s, i) => {
    const subset = DIRECTIONS.map(dir => {
      const row = windData.find(d => d.direction === dir && d.strength === s);
      return row ? row.frequency : 0;
    });

    return {
      type: 'barpolar',
      name: `Fuerza ${s}`,
      r: subset,
      theta: DIRECTIONS,
      marker: {
        color: PLASMA_R[i],
        line: { color: 'rgba(0,0,0,0.3)', width: 0.5 },
      },
      hovertemplate:
        '<b>Dirección:</b> %{theta}<br>' +
        '<b>Frecuencia:</b> %{r:.1f}<extra>' + s + '</extra>',
    };
  });

  const layout = {
    barmode: 'stack',
    polar: {
      bgcolor: 'rgba(13,21,38,0.8)',
      radialaxis: {
        visible: true,
        tickfont: { color: '#7a94b8', family: 'DM Mono', size: 10 },
        gridcolor: 'rgba(0,229,255,0.1)',
        linecolor: 'rgba(0,229,255,0.2)',
      },
      angularaxis: {
        tickfont: { color: '#e8f4fd', family: 'DM Mono', size: 11 },
        gridcolor: 'rgba(0,229,255,0.08)',
        linecolor: 'rgba(0,229,255,0.15)',
        direction: 'clockwise',
        rotation: 90, // Norte arriba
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
        config={{ responsive: true, displaylogo: false }}
        style={{ width: '100%', height: '100%' }}
        useResizeHandler
      />
    </div>
  );
};

export default BarPolar;
