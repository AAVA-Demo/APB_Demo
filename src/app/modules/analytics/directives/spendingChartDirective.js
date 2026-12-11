(function() {
  'use strict';
  angular.module('analytics.module')
    .directive('spendingChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          labels: '=',
          data: '=',
          colors: '=',
          type: '@'
        },
        template: '<canvas id="chart-{{$id}}" class="chart chart-{{type}}"></canvas>',
        link: function(scope, element, attrs) {
          $timeout(() => {
            const ctx = element.find('canvas')[0].getContext('2d');
            new Chart(ctx, {
              type: scope.type || 'pie',
              data: {
                labels: scope.labels,
                datasets: [{
                  data: scope.data,
                  backgroundColor: scope.colors
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false
              }
            });
          }, 100);
        }
      };
    }]);
})();