// src/components/Visualizations.js
import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Visualizations = ({ mentors }) => {
  const data = {
    labels: mentors.map(m => m.name),
    datasets: [{
      label: 'Match Score %',
      data: mentors.map(m => m.matchScore),
      backgroundColor: [
        'rgba(75, 192, 192, 0.6)',
        'rgba(54, 162, 235, 0.6)',
        'rgba(255, 206, 86, 0.6)',
        'rgba(255, 99, 132, 0.6)',
        'rgba(153, 102, 255, 0.6)',
      ],
      borderColor: [
        'rgba(75, 192, 192, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(255, 99, 132, 1)',
        'rgba(153, 102, 255, 1)',
      ],
      borderWidth: 1,
    }],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Top 5 Mentor Scores' },
    },
    scales: { y: { beginAtZero: true, max: 100 } }
  };

  return (
    <div className="visualizations-box">
      <h3>Visualizations</h3>
      <Bar data={data} options={options} />
    </div>
  );
};

export default Visualizations;