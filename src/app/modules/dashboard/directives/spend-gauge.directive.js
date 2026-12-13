(function() {
  'use strict';
  angular.module('app.dashboard')
    .directive('spendGauge', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          value: '=',
          max: '=',
          label: '@'
        },
        template: '<div class="spend-gauge">' +
                  '<canvas id="gaugeChart" width="200" height="200"></canvas>' +
                  '<p class="text-center">{{label}}</p>' +
                  '</div>',
        link: function(scope, element) {
          $timeout(function() {
            const canvas = element.find('canvas')[0];
            const ctx = canvas.getContext('2d');
            const percent = scope.max > 0 ? (scope.value / scope.max * 100) : 0;
            new Chart(ctx, {
              type: 'doughnut',
              data: {
                datasets: [{
                  data: [percent, 100 - percent],
                  backgroundColor: ['#5cb85c', '#f0f0f0']
                }]
              },
              options: {
                responsive: false,
                cutoutPercentage: 70,
                legend: { display: false },
                tooltips: { enabled: false }
              }
            });
          }, 100);
        }
      };
    }]);
})();