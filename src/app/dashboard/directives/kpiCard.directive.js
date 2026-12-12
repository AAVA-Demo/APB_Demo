(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '@',
          value: '=',
          icon: '@'
        },
        template: '<div class="kpi-card panel panel-primary">' +
                  '<div class="panel-heading"><h4><i class="glyphicon {{icon}}"></i> {{title}}</h4></div>' +
                  '<div class="panel-body"><h2>₹{{value | number:0}}</h2></div>' +
                  '</div>'
      };
    }]);
})();