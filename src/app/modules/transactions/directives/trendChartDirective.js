(function() {
  'use strict';
  angular.module('transactionManagement')
    .directive('trendChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '='
        },
        template: '<canvas id="trendChart" width="400" height="150"></canvas>',
        link: function(scope, element) {
          var chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData && newData.labels && newData.labels.length > 0) {
              $timeout(function() {
                var ctx = element.find('canvas')[0].getContext('2d');
                if (chart) {
                  chart.destroy();
                }
                chart = new Chart(ctx, {
                  type: 'line',
                  data: newData,
                  options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                      yAxes: [{
                        ticks: {
                          beginAtZero: true,
                          callback: function(value) {
                            return '₹' + value;
                          }
                        }
                      }]
                    },
                    tooltips: {
                      callbacks: {
                        label: function(tooltipItem) {
                          return '₹' + tooltipItem.yLabel.toFixed(2);
                        }
                      }
                    }
                  }
                });
              }, 100);
            }
          });
        }
      };
    }]);
})();