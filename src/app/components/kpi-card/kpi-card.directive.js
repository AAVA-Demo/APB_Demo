(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('kpiCard', kpiCard);
  function kpiCard() {
    return {
      restrict: 'E',
      scope: {
        icon: '@',
        label: '@',
        value: '@'
      },
      template: '<div class="kpi-card"><div class="row"><div class="col-xs-3"><i class="fa {{icon}} icon"></i></div><div class="col-xs-9"><h3>{{label}}</h3><div class="value">{{value}}</div></div></div></div>'
    };
  }
})();