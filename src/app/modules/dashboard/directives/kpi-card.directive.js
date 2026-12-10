(function() {
  'use strict';
  angular.module('app.dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '@',
          value: '=',
          icon: '@',
          trend: '@'
        },
        template: '<div class="kpi-card">' +
                  '<h4>{{title}}</h4>' +
                  '<div class="value">{{value | currency}}</div>' +
                  '<span ng-if="trend" class="trend">{{trend}}</span>' +
                  '</div>'
      };
    }]);
})();