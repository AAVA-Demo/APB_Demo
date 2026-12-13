(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .directive('kpiCard', kpiCard);
  function kpiCard() {
    return {
      restrict: 'E',
      scope: {
        label: '@',
        value: '=',
        icon: '@'
      },
      template: '<div class="panel panel-default kpi-card">' +
                '  <div class="panel-body">' +
                '    <div class="row">' +
                '      <div class="col-xs-3"><i class="glyphicon" ng-class="icon"></i></div>' +
                '      <div class="col-xs-9 text-right">' +
                '        <div class="kpi-value">{{ value | currency }}</div>' +
                '        <div class="kpi-label">{{ label }}</div>' +
                '      </div>' +
                '    </div>' +
                '  </div>' +
                '</div>'
    };
  }
})();