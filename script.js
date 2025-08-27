// Bar chart (Présences statistiques)
const ctxBar = document.getElementById('barChart').getContext('2d');
new Chart(ctxBar, {
  type: 'bar',
  data: {
    labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"],
    datasets: [
      {
        label: "Présence",
        data: [50, 60, 70, 65, 45, 40, 55, 77, 70, 65, 50, 75],
        backgroundColor: "#009688",
        borderRadius: 8
      },
      {
        label: "Retard",
        data: [10, 15, 20, 12, 15, 10, 13, 15, 20, 18, 12, 14],
        backgroundColor: "#80cbc4",
        borderRadius: 8
      },
      {
        label: "Absences",
        data: [0, 5, 10, 0, 0, 0, 3, 0, 5, 0, 2, 0],
        backgroundColor: "#ff9800",
        borderRadius: 8
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      datalabels: {
        anchor: 'end',
        align: 'top',
        color: '#000',
        font: { weight: 'bold' }
      }
    },
    scales: {
      x: { stacked: true, grid: { display: false } },
      y: { stacked: true, beginAtZero: true, max: 100 }
    }
  },
  plugins: [ChartDataLabels]
});

// Donut chart Apprenants
new Chart(document.getElementById("donutChart"), {
  type: 'doughnut',
  data: {
    labels: ["Femmes", "Hommes"],
    datasets: [{
      data: [35, 65],
      backgroundColor: ["#ff9800", "#009688"]
    }]
  },
  options: {
    plugins: {
      legend: { position: 'bottom' }
    },
    cutout: "70%"
  }
});

// Insertion Pro (cercle plein)
new Chart(document.getElementById("insertionChart"), {
  type: 'doughnut',
  data: {
    labels: ["Insertion", "Reste"],
    datasets: [{
      data: [100, 0],
      backgroundColor: ["#009688", "#eee"]
    }]
  },
  options: { cutout: "70%", plugins: { legend: { display: false } } }
});

// Féminisation
new Chart(document.getElementById("femChart"), {
  type: 'doughnut',
  data: {
    labels: ["Femmes", "Hommes"],
    datasets: [{
      data: [56, 44],
      backgroundColor: ["#ff9800", "#009688"]
    }]
  },
  options: { cutout: "70%", plugins: { legend: { display: false } } }
});
