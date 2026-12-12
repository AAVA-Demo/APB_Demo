(function() {
  'use strict';
  angular.module('dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '=',
          value: '=',
          icon: '=',
          type: '='
        },
        template: '<div class="panel panel-primary kpi-card">' +
                  '  <div class="panel-body">' +
                  '    <div class="row">' +
                  '      <div class="col-xs-3">' +
                  '        <span class="glyphicon {{icon}} kpi-icon"></span>' +
                  '      </div>' +
                  '      <div class="col-xs-9 text-right">' +
                  '        <div class="kpi-value">{{formattedValue}}</div>' +
                  '        <div class="kpi-title">{{title}}</div>' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$watch('value', function(newVal) {
            if (scope.type === 'currency') {
              scope.formattedValue = '$' + (newVal || 0).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
            } else {
              scope.formattedValue = newVal;
            }
          });
        }
      };
    }]);