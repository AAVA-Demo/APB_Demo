(function() {
  'use strict';
  angular.module('creditDashboard')
    .directive('ccKpiTile', [function() {
      return {
        restrict: 'E',
        scope: {
          label: '@',
          value: '=',
          currency: '@'
        },
        template: '<div class="kpi-tile">' +
                  '<div class="kpi-label">{{label}}</div>' +
                  '<div class="kpi-value">{{currency}}{{value | number:2}}</div>' +
                  '</div>'
      };
    }]);
})();