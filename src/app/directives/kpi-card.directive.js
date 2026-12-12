(function() {
  'use strict';
  angular.module('creditCardApp').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '@',
        icon: '@'
      },
      template: '<div class="kpi-card"><h3><i class="glyphicon" ng-class="icon"></i> {{title}}</h3><div class="value">{{value}}</div></div>'
    };
  }]);
})();