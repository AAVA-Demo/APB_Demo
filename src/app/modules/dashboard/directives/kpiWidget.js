(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('kpiWidget', [function() {
      return {
        restrict: 'E',
        scope: {
          kpi: '='
        },
        template: '<div class="panel panel-default kpi-widget">' +
                  '<div class="panel-body">' +
                  '<div class="row">' +
                  '<div class="col-xs-3"><span class="glyphicon {{kpi.icon}} kpi-icon"></span></div>' +
                  '<div class="col-xs-9 text-right">' +
                  '<div class="kpi-value">{{kpi.unit}}{{kpi.value | number:0}}</div>' +
                  '<div class="kpi-label">{{kpi.label}}</div>' +
                  '</div>' +
                  '</div>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$watch('kpi', function(newVal) {
            if (newVal && newVal.trend === 'up') {
              element.find('.panel').addClass('panel-success');
            } else if (newVal && newVal.trend === 'down') {
              element.find('.panel').addClass('panel-warning');
            } else {
              element.find('.panel').addClass('panel-info');
            }
          });
        }
      };
    }]);
})();