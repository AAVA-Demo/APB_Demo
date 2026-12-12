(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('ccSpendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartTitle: '@'
        },
        template: '<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          let chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData) {
              scope.renderChart(newData);
            }
          });
          scope.renderChart = function(data) {
            const canvas = element.find('canvas')[0];
            const ctx = canvas.getContext('2d');
            if (chart) {
              chart.destroy();
            }
            if (scope.chartType === 'pie') {
              chart = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: data.map(function(item) { return item.category; }),
                  datasets: [{
                    data: data.map(function(item) { return item.amount; }),
                    backgroundColor: [
                      '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                      '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                    ]
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  title: {
                    display: true,
                    text: scope.chartTitle || 'Spending Chart'
                  },
                  tooltips: {
                    callbacks: {
                      label: function(tooltipItem, data) {
                        const label = data.labels[tooltipItem.index];
                        const value = data.datasets[0].data[tooltipItem.index];
                        return label + ': $' + value.toFixed(2);
                      }
                    }
                  }
                }
              });
            } else if (scope.chartType === 'line') {
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: data.map(function(item) { return item.month; }),
                  datasets: [{
                    label: 'Monthly Spend',
                    data: data.map(function(item) { return item.totalSpend; }),
                    borderColor: '#36A2EB',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    fill: true
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  title: {
                    display: true,
                    text: scope.chartTitle || 'Trend Chart'
                  },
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
                        return 'Spend: $' + tooltipItem.yLabel.toFixed(2);
                      }
                    }
                  }
                }
              });
            }
          };
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();