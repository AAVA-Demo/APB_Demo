(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('chartDirective', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartTitle: '@'
        },
        template: '<div class="chart-wrapper"><canvas id="{{canvasId}}"></canvas></div>',
        link: function(scope, element, attrs) {
          scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          function renderChart() {
            if (!scope.chartData || scope.chartData.length === 0) {
              return;
            }
            $timeout(function() {
              var canvas = document.getElementById(scope.canvasId);
              if (!canvas) return;
              var ctx = canvas.getContext('2d');
              if (chart) {
                chart.destroy();
              }
              var chartConfig = {};
              if (scope.chartType === 'pie') {
                chartConfig = {
                  type: 'pie',
                  data: {
                    labels: scope.chartData.map(function(d) { return d.category; }),
                    datasets: [{
                      data: scope.chartData.map(function(d) { return d.totalAmount; }),
                      backgroundColor: [
                        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                        '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                      ]
                    }]
                  },
                  options: {
                    responsive: true,
                    title: {
                      display: true,
                      text: scope.chartTitle || 'Category Distribution'
                    },
                    tooltips: {
                      callbacks: {
                        label: function(tooltipItem, data) {
                          var label = data.labels[tooltipItem.index];
                          var value = data.datasets[0].data[tooltipItem.index];
                          return label + ': $' + value.toFixed(2);
                        }
                      }
                    }
                  }
                };
              } else if (scope.chartType === 'line') {
                chartConfig = {
                  type: 'line',
                  data: {
                    labels: scope.chartData.map(function(d) { return d.month + ' ' + d.year; }),
                    datasets: [{
                      label: 'Monthly Spend',
                      data: scope.chartData.map(function(d) { return d.totalSpend; }),
                      borderColor: '#36A2EB',
                      backgroundColor: 'rgba(54, 162, 235, 0.2)',
                      fill: true
                    }]
                  },
                  options: {
                    responsive: true,
                    title: {
                      display: true,
                      text: scope.chartTitle || 'Monthly Trend'
                    },
                    scales: {
                      yAxes: [{
                        ticks: {
                          beginAtZero: true,
                          callback: function(value) {
                            return '$' + value;
                          }
                        }
                      }]
                    }
                  }
                };
              } else if (scope.chartType === 'bar') {
                chartConfig = {
                  type: 'bar',
                  data: {
                    labels: scope.chartData.map(function(d) { return d.category; }),
                    datasets: [{
                      label: 'Spending by Category',
                      data: scope.chartData.map(function(d) { return d.totalAmount; }),
                      backgroundColor: '#36A2EB'
                    }]
                  },
                  options: {
                    responsive: true,
                    title: {
                      display: true,
                      text: scope.chartTitle || 'Category Spending'
                    },
                    scales: {
                      yAxes: [{
                        ticks: {
                          beginAtZero: true,
                          callback: function(value) {
                            return '$' + value;
                          }
                        }
                      }]
                    }
                  }
                };
              }
              chart = new Chart(ctx, chartConfig);
            }, 100);
          }
          scope.$watch('chartData', function(newVal, oldVal) {
            if (newVal) {
              renderChart();
            }
          }, true);
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
  chartDirective.$inject = ['$timeout'];
})();