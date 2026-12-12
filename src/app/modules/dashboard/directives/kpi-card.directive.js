(function() {
  'use strict';
  angular.module('app.dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          label: '@',
          value: '=',
          icon: '@',
          trend: '@'
        },
        template: '<div class="kpi-card panel panel-default">' +
                  '<div class="panel-body">' +
                  '<div class="kpi-icon"><i class="glyphicon glyphicon-{{icon}}"></i></div>' +
                  '<div class="kpi-label">{{label}}</div>' +
                  '<div class="kpi-value">{{value | currency}}</div>' +
                  '<div class="kpi-trend" ng-if="trend"><span class="label label-{{trend === \'up\' ? \'success\' : \'danger\'}}">{{trend}}</span></div>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$watch('value', function(newVal) {
            if (newVal !== undefined && newVal !== null) {
              element.find('.kpi-value').text('$' + newVal.toFixed(2));
            }
          });
        }
      };
    }]);
})();