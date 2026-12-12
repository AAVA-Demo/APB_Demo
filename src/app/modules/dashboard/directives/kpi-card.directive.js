(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          label: '@',
          value: '=',
          icon: '@',
          trend: '@'
        },
        template: '<div class="kpi-card"><div class="kpi-icon"><i class="glyphicon {{icon}}"></i></div><div class="kpi-content"><h4>{{label}}</h4><h2>₹{{value | number:2}}</h2><span class="kpi-trend" ng-if="trend">{{trend}}</span></div></div>'
      };
    }]);
})();