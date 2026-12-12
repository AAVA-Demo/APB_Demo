angular.module('analyticsModule').factory('ChartConfigFactory', [function() {
  var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
  return {
    getPieChartConfig: function(labels, data) {
      return {
        type: 'pie',
        data: {
          labels: labels,
          datasets: [{
            data: data,
            backgroundColor: colors
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          legend: {
            position: 'bottom'
          },
          tooltips: {
            callbacks: {
              label: function(tooltipItem, chartData) {
                var label = chartData.labels[tooltipItem.index] || '';
                var value = chartData.datasets[0].data[tooltipItem.index];
                return label + ': $' + value.toFixed(2);
              }
            }
          }
        }
      };
    },
    getLineChartConfig: function(labels, data) {
      return {
        type: 'line',
        data: {
          labels: labels,
          datasets: [{
            label: 'Monthly Spend',
            data: data,
            borderColor: '#36A2EB',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            yAxes: [{
              ticks: {
                beginAtZero: true,
                callback: function(value) {
                  return '$' + value.toFixed(2);
                }
              }
            }]
          },
          tooltips: {
            callbacks: {
              label: function(tooltipItem) {
                return 'Spend: $' + tooltipItem.yLabel.toFixed(2);
              }
            }
          }
        }
      };
    },
    getBarChartConfig: function(labels, data) {
      return {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [{
            label: 'Spending',
            data: data,
            backgroundColor: colors
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            yAxes: [{
              ticks: {
                beginAtZero: true,
                callback: function(value) {
                  return '$' + value.toFixed(2);
                }
              }
            }]
          }
        }
      };
    }
  };
}]);