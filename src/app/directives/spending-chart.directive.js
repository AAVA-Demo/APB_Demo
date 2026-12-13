(function() {
  'use strict';
  angular.module('creditCard.directives')
    .directive('spendingChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '='
        },
        template: '<canvas id="{{ canvasId }}" width="400" height="300"></canvas>',
        link: function(scope, element) {
          scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
          let chartInstance = null;
          scope.$watch('chartData', function(newData) {
            if (newData) {
              $timeout(function() {
                const canvas = document.getElementById(scope.canvasId);
                if (!canvas) return;
                const ctx = canvas.getContext('2d');
                if (chartInstance) {
                  chartInstance.destroy();
                }
                let chartConfig = {};
                if (scope.chartType === 'pie') {
                  const labels = Object.keys(newData);
                  const values = Object.values(newData);
                  chartConfig = {
                    type: 'pie',
                    data: {
                      labels: labels,
                      datasets: [{
                        data: values,
                        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                      }]
                    },
                    options: {
                      responsive: true,
                      maintainAspectRatio: false
                    }
                  };
                } else if (scope.chartType === 'line') {
                  const labels = newData.map(d => d.month);
                  const values = newData.map(d => d.totalSpend);
                  chartConfig = {
                    type: 'line',
                    data: {
                      labels: labels,
                      datasets: [{
                        label: 'Monthly Spend',
                        data: values,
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
                            beginAtZero: true
                          }
                        }]
                      }
                    }
                  };
                }
                chartInstance = new Chart(ctx, chartConfig);
              }, 100);
            }
          }, true);
          scope.$on('$destroy', function() {
            if (chartInstance) {
              chartInstance.destroy();
            }
          });
        }
      };
    }]);
})();