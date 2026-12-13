(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          kpiName: '=',
          kpiValue: '=',
          kpiIcon: '=',
          kpiFormat: '='
        },
        template: '<div class="kpi-card"><div><i class="fa {{kpiIcon}} fa-2x" style="color: #3498db;"></i></div><div class="kpi-value">{{formattedValue}}</div><div class="kpi-label">{{kpiName}}</div></div>',
        link: function(scope, element, attrs) {
          scope.$watch('kpiValue', function(newVal) {
            if (scope.kpiFormat === 'currency') {
              scope.formattedValue = '₹' + (newVal || 0).toLocaleString('en-IN');
            } else {
              scope.formattedValue = newVal || 0;
            }
          });
        }
      };
    }]);
})();