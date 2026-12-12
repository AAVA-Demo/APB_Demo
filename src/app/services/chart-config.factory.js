(function() {
  'use strict';
  angular.module('creditCardApp').factory('ChartConfigFactory', [function() {
    return {
      getPieConfig: function(labels, data) {
        return {
          type: 'pie',
          data: {
            labels: labels,
            datasets: [{
              data: data,
              backgroundColor: ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6']
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            legend: { position: 'right' }
          }
        };
      },
      getBarConfig: function(labels, data) {
        return {
          type: 'bar',
          data: {
            labels: labels,
            datasets: [{
              label: 'Monthly Spend',
              data: data,
              backgroundColor: '#3498db'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              yAxes: [{ ticks: { beginAtZero: true } }]
            }
          }
        };
      },
      getLineConfig: function(labels, data) {
        return {
          type: 'line',
          data: {
            labels: labels,
            datasets: [{
              label: 'Spending Trend',
              data: data,
              borderColor: '#3498db',
              backgroundColor: 'rgba(52, 152, 219, 0.1)',
              fill: true
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              yAxes: [{ ticks: { beginAtZero: true } }]
            }
          }
        };
      }
    };
  }]);
})();