(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('kpiWidget', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '@',
          value: '=',
          icon: '@',
          color: '@'
        },
        templateUrl: 'src/app/dashboard/directives/kpi-widget.template.html'
      };
    }]);
})();