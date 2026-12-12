(function() {
  'use strict';
  angular.module('dashboard.financialModule')
    .directive('kpiWidget', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '=',
          value: '=',
          icon: '='
        },
        template: '<div class="kpi-card"><h3>{{ title }}</h3><div class="value">{{ icon }}{{ value | number:0 }}</div></div>'
      };
    }]);
})();