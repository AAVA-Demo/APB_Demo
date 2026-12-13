(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('kpiWidget', [function() {
      return {
        restrict: 'E',
        scope: {
          kpi: '='
        },
        template: '<div class="kpi-card">' +
                  '  <h3><span class="glyphicon" ng-class="kpi.icon"></span> {{ kpi.name }}</h3>' +
                  '  <div class="value">{{ kpi.unit }}{{ kpi.value | number:0 }}</div>' +
                  '</div>'
      };
    }]);
})();