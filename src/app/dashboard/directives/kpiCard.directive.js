(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          icon: '@',
          label: '@',
          value: '=',
          trend: '@'
        },
        templateUrl: 'src/app/dashboard/directives/kpi-card.html',
        link: function(scope) {
          scope.formatValue = function(val) {
            if (typeof val === 'number') {
              return '₹' + val.toLocaleString('en-IN', {maximumFractionDigits: 2});
            }
            return val;
          };
        }
      };
    }]);
})();