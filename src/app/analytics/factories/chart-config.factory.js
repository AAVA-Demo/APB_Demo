(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .factory('ChartConfigFactory', [function() {
      return {
        getLineChartConfig: function(labels, data, label) {
          return {
            type: 'line',
            data: {
              labels: labels,
              datasets: [{
                label: label,
                data: data,
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                tension: 0.4,
                fill: true
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              scales: {
                yAxes: [{
                  ticks: {
                    beginAtZero: true,
                    callback: function(value) {
                      return '$' + value.toLocaleString();
                    }
                  }
                }]
              },
              tooltips: {
                callbacks: {
                  label: function(tooltipItem) {
                    return label + ': $' + tooltipItem.yLabel.toLocaleString();
                  }
                }
              }
            }
          };
        },
        getPieChartConfig: function(labels, data) {
          return {
            type: 'pie',
            data: {
              labels: labels,
              datasets: [{
                data: data,
                backgroundColor: [
                  '#3498db', '#e74c3c', '#2ecc71', '#f39c12',
                  '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6'
                ]
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              tooltips: {
                callbacks: {
                  label: function(tooltipItem, data) {
                    var label = data.labels[tooltipItem.index];
                    var value = data.datasets[0].data[tooltipItem.index];
                    return label + ': $' + value.toLocaleString();
                  }
                }
              }
            }
          };
        }
      };
    }]);
})();