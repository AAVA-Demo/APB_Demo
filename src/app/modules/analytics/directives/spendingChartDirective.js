(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('spendingChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '='
        },
        template: '<canvas id="spendingChart" width="400" height="200"></canvas>',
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
                  type: 'pie',
                  data: newData,
                  options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    legend: {position: 'right'},
                    tooltips: {
                      callbacks: {
                        label: function(tooltipItem, data) {
                          var label = data.labels[tooltipItem.index] || '';
                          var value = data.datasets[0].data[tooltipItem.index] || 0;
                          return label + ': ₹' + value.toFixed(2);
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