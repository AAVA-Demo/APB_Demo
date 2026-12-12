(function() {
  'use strict';
  angular.module('creditCardApp.analytics').directive('spendingChart', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        type: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
        let chart = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            renderChart(newData);
          }
        }, true);
        const renderChart = (data) => {
          const canvas = document.getElementById(scope.chartId);
          if (!canvas) return;
          const ctx = canvas.getContext('2d');
          if (chart) chart.destroy();
          if (scope.type === 'category') {
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: data.map(d => d.category),
                datasets: [{
                  data: data.map(d => d.totalAmount),
                  backgroundColor: ['#3498db', '#e74c3c', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6', '#d35400']
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: { position: 'right' },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem, data) {
                      const label = data.labels[tooltipItem.index];
                      const value = data.datasets[0].data[tooltipItem.index];
                      return label + ': $' + value.toFixed(0);
                    }
                  }
                }
              }
            });
          } else if (scope.type === 'trend') {
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: data.map(d => d.month),
                datasets: [{
                  label: 'Monthly Spend',
                  data: data.map(d => d.totalSpend),
                  borderColor: '#3498db',
                  backgroundColor: 'rgba(52, 152, 219, 0.1)',
                  fill: true,
                  tension: 0.4
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{
                    ticks: {
                      callback: function(value) {
                        return '$' + value.toFixed(0);
                      }
                    }
                  }]
                },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem) {
                      return 'Spend: $' + tooltipItem.yLabel.toFixed(0);
                    }
                  }
                }
              }
            });
          }
        };
        scope.$on('$destroy', function() {
          if (chart) chart.destroy();
        });
      }
    };
  }]);
})();