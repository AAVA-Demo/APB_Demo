(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').directive('kpiWidget', [function() {
    return {
      restrict: 'E',
      scope: {
        kpi: '<'
      },
      template: '<div class="kpi-widget"><h3>{{kpi.label}}</h3><div class="value">{{kpi.value | number:0}}<span class="unit"> {{kpi.unit}}</span></div></div>'
    };
  }]);
})();