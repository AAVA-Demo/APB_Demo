(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .directive('kpiWidget', [kpiWidget]);
  function kpiWidget() {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '=',
        icon: '@'
      },
      template: '<div class="kpi-widget panel panel-default">' +
                '  <div class="panel-body">' +
                '    <div class="row">' +
                '      <div class="col-xs-3">' +
                '        <i class="glyphicon" ng-class="icon"></i>' +
                '      </div>' +
                '      <div class="col-xs-9 text-right">' +
                '        <div class="kpi-value">{{formattedValue}}</div>' +
                '        <div class="kpi-title">{{title}}</div>' +
                '      </div>' +
                '    </div>' +
                '  </div>' +
                '</div>',
      link: function(scope) {
        scope.$watch('value', function(newVal) {
          if (typeof newVal === 'number') {
            scope.formattedValue = '$' + newVal.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
          } else {
            scope.formattedValue = newVal || '$0.00';
          }
        });
      }
    };
  }
})();