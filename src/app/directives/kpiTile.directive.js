(function() {
  'use strict';
  angular.module('creditCardApp').directive('kpiTile', [function() {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '=',
        icon: '@'
      },
      template: '<div class="kpi-tile"><div class="kpi-icon"><i class="glyphicon {{icon}}"></i></div><div class="kpi-content"><h4>{{title}}</h4><p class="kpi-value">{{value | currency}}</p></div></div>'
    };
  }]);
})();