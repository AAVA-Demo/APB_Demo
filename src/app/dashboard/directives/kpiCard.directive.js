(function() {
  'use strict';
  angular.module('dashboard.module')
    .directive('kpiCard', function() {
      return {
        restrict: 'E',
        scope: {
          label: '@',
          value: '=',
          icon: '@'
        },
        template: '<div class="panel panel-primary">' +
                  '<div class="panel-heading">' +
                  '<h3 class="panel-title"><i class="glyphicon {{icon}}"></i> {{label}}</h3>' +
                  '</div>' +
                  '<div class="panel-body">' +
                  '<h2>{{value | currencyFormat}}</h2>' +
                  '</div>' +
                  '</div>'
      };
    });
})();