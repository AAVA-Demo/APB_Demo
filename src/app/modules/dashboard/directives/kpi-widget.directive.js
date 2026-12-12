(function() {
  'use strict';
  angular.module('dashboard.module')
    .directive('kpiWidget', [function() {
      return {
        restrict: 'E',
        scope: {
          label: '@',
          value: '=',
          icon: '@'
        },
        template: '<div class="kpi-widget">' +
                  '<div class="label">{{label}}</div>' +
                  '<div class="value">{{value | currency:"$":0}}</div>' +
                  '</div>'
      };
    }]);
})();