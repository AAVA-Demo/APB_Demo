(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '=',
          value: '=',
          icon: '=',
          color: '='
        },
        template: '<div class="kpi-card {{color}}"><span class="glyphicon kpi-icon" ng-class="icon"></span><h4>{{title}}</h4><div class="kpi-value">{{value | currency}}</div></div>'
      };
    }]);
})();