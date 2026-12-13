(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '=',
          value: '=',
          format: '='
        },
        template: '<div class="kpi-card">' +
                  '  <h3>{{ title }}</h3>' +
                  '  <div class="kpi-value" ng-if="format === \'currency\'">{{ value | currency:\'₹\' }}</div>' +
                  '  <div class="kpi-value" ng-if="format !== \'currency\'">{{ value }}</div>' +
                  '</div>'
      };
    }]);
})();