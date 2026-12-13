(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartDirective', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartTitle: '@'
        },
        template: '<canvas id="{{chartId}}" width="400" height="250"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          function renderChart() {
            if (!scope.chartData || !window.Chart) return;
            $timeout(function() {
              var ctx = document.getElementById(scope.chartId);
              if (!ctx) return;
              if (chart) {
                chart.destroy();
              }
              var config = {};
              if (scope.chartType === 'pie') {
                config = {
                  type: 'pie',
                  data: {
                    labels: scope.chartData.labels,
                    datasets: [{
                      data: scope.chartData.data,
                      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    title: {
                      display: true,
                      text: scope.chartTitle
                    }
                  }
                };
              } else if (scope.chartType === 'line') {
                config = {
                  type: 'line',
                  data: {
                    labels: scope.chartData.labels,
                    datasets: [{
                      label: 'Monthly Spend',
                      data: scope.chartData.data,
                      borderColor: '#36A2EB',
                      backgroundColor: 'rgba(54, 162, 235, 0.2)',
                      fill: true
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    title: {
                      display: true,
                      text: scope.chartTitle
                    },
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
              chart = new Chart(ctx, config);
            }, 100);
          }
          scope.$watch('chartData', function(newVal) {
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
})();