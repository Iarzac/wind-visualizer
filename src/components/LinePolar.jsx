import React from 'react';
import Plot from 'react-plotly.js';
import { windData, STRENGTHS, DIRECTIONS } from '../windData';
import styles from './Chart.module.css';

const LINE_COLORS = ['#f0f921','#fca636','#e16462','#b12a90','#6a00a8','#0d0887'].reverse();

const LinePolar = () => {
  const traces = STRENGTHS.map((s, i) => {
    // Agrupar por dirección, sumar frecuencias para ese nivel de fuerza
    const subset = DIRECTIONS.map(dir => {
      const row = windData.find(d => d.direction === dir && d.strength === s);
      return row ? row.frequency : 0;
    });

    // Cerrar el polígono repitiendo el primer punto
    const rClosed     = [...subset, subset[0]];
    const thetaClosed = [...DIRECTIONS, DIRECTIONS[0]];

    return {
      type: 'scatterpolar',
      mode: 'lines+markers',
      name: `Fuerza ${s}`,
      r: rClosed,
      theta: thetaClosed,
      fill: 'toself',
      fillcolor: LINE_COLORS[i] + '18',
      line: { color: LINE_COLORS[i], width: 2 },
      marker: { color: LINE_COLORS[i], size: 5 },
      hovertemplate:
        '<b>Dirección:</b> %{theta}<br>' +
        '<b>Frecuencia:</b> %{r:.1f}<extra>' + s + '</extra>',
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
        config={{ responsive: true, displaylogo: false }}
        style={{ width: '100%', height: '100%' }}
        useResizeHandler
      />
    </div>
  );
};

export default LinePolar;
