(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('spendChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartTitle: '@'
        },
        template: '<div class="chart-container"><canvas id="{{ chartId }}"></canvas></div>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          let chartInstance = null;
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              renderChart(newData);
            }
          }, true);
          function renderChart(data) {
            const canvas = element.find('canvas')[0];
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (chartInstance) {
              chartInstance.destroy();
            }
            const chartType = scope.chartType || 'bar';
            let chartConfig = {};
            if (chartType === 'line') {
              chartConfig = {
                type: 'line',
                data: {
                  labels: data.map(function(d) { return d.month; }),
                  datasets: [{
                    label: scope.chartTitle || 'Monthly Spend',
                    data: data.map(function(d) { return d.totalSpend; }),
                    borderColor: 'rgb(75, 192, 192)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    tension: 0.1
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  scales: {
                    yAxes: [{
                      ticks: {
                        beginAtZero: true
                      }
                    }]
                  }
                }
              };
            } else if (chartType === 'pie') {
              chartConfig = {
                type: 'pie',
                data: {
                  labels: data.map(function(d) { return d.categoryName; }),
                  datasets: [{
                    data: data.map(function(d) { return d.totalAmount; }),
                    backgroundColor: [
                      'rgb(255, 99, 132)',
                      'rgb(54, 162, 235)',
                      'rgb(255, 205, 86)',
                      'rgb(75, 192, 192)',
                      'rgb(153, 102, 255)',
                      'rgb(255, 159, 64)',
                      'rgb(201, 203, 207)',
                      'rgb(100, 181, 246)',
                      'rgb(255, 138, 101)'
                    ]
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true
                }
              };
            } else {
              chartConfig = {
                type: 'bar',
                data: {
                  labels: data.map(function(d) { return d.categoryName; }),
                  datasets: [{
                    label: scope.chartTitle || 'Category Spending',
                    data: data.map(function(d) { return d.totalAmount; }),
                    backgroundColor: 'rgba(54, 162, 235, 0.6)',
                    borderColor: 'rgb(54, 162, 235)',
                    borderWidth: 1
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  scales: {
                    yAxes: [{
                      ticks: {
                        beginAtZero: true
                      }
                    }]
                  }
                }
              };
            }
            chartInstance = new Chart(ctx, chartConfig);
          }
          scope.$on('$destroy', function() {
            if (chartInstance) {
              chartInstance.destroy();
            }
          });
        }
      };
    }]);
})();