(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '@',
          value: '=',
          icon: '@',
          currency: '@'
        },
        template: '<div class="kpi-card">' +
                  '  <h4>{{title}}</h4>' +
                  '  <div class="value">' +
                  '    <span ng-if="currency">{{currency}} </span>' +
                  '    <span>{{value | number:0}}</span>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();