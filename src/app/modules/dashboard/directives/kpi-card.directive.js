(function() {
  'use strict';
  angular.module('app.dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          metric: '='
        },
        template: '<div class="kpi-card panel panel-default">' +
                  '  <div class="panel-body">' +
                  '    <div class="kpi-icon"><span class="glyphicon {{ metric.icon }}"></span></div>' +
                  '    <div class="kpi-content">' +
                  '      <h4 class="kpi-label">{{ metric.label }}</h4>' +
                  '      <h2 class="kpi-value">{{ formatValue(metric.value, metric.format) }}</h2>' +
                  '      <div class="kpi-trend" ng-if="metric.trend !== \'neutral\'">' +
                  '        <span class="glyphicon" ng-class="{' +
                  '          \'glyphicon-arrow-up text-danger\': metric.trend === \'up\' && metric.label.indexOf(\'Outstanding\') > -1,' +
                  '          \'glyphicon-arrow-down text-success\': metric.trend === \'down\' && metric.label.indexOf(\'Available\') > -1,' +
                  '          \'glyphicon-arrow-up text-success\': metric.trend === \'up\' && metric.label.indexOf(\'Monthly\') > -1' +
                  '        }"></span>' +
                  '        <span>{{ metric.trendPercentage }}%</span>' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.formatValue = function(value, format) {
            if (format === 'currency') {
              return '$' + (value || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
            }
            return value;
          };
        }
      };
    }]);
})();