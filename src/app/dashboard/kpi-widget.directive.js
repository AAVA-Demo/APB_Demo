(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('kpiWidget', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '@',
          value: '=',
          icon: '@'
        },
        template: '<div class="kpi-widget"><div class="kpi-icon"><i class="glyphicon {{icon}}"></i></div><div class="kpi-content"><h4>{{title}}</h4><h2>₹{{value | number:0}}</h2></div></div>'
      };
    }]);
})();