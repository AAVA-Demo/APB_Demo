(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          labels: '=',
          type: '@'
        },
        template: '<canvas id="spendingChart" class="chart" chart-data="data" chart-labels="labels"></canvas>',
        link: function(scope, element, attrs) {
        }
      };
    }]);
})();