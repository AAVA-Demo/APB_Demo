(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          label: '@',
          value: '@',
          icon: '@'
        },
        template: '<div class="panel panel-info kpi-card">' +
                  '<div class="panel-body">' +
                  '<div class="row">' +
                  '<div class="col-xs-3">' +
                  '<span class="glyphicon {{icon}} kpi-icon"></span>' +
                  '</div>' +
                  '<div class="col-xs-9 text-right">' +
                  '<div class="kpi-value">{{value}}</div>' +
                  '<div class="kpi-label">{{label}}</div>' +
                  '</div>' +
                  '</div>' +
                  '</div>' +
                  '</div>'
      };
    }]);
})();