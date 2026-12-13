(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          kpi: '<'
        },
        template: '<div class="kpi-card">' +
                  '<h3><span class="glyphicon {{kpi.icon}}"></span> {{kpi.title}}</h3>' +
                  '<div class="value">{{kpi.value | currency:"₹":0}}</div>' +
                  '<div class="trend" ng-class="kpi.trend" ng-if="kpi.trendValue !== 0">' +
                  '<span ng-if="kpi.trend === \'up\'">▲</span>' +
                  '<span ng-if="kpi.trend === \'down\'">▼</span>' +
                  '{{kpi.trendValue | number:1}}% from last month' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$onChanges = function(changes) {
            if (changes.kpi && changes.kpi.currentValue) {
              scope.kpi = changes.kpi.currentValue;
            }
          };
        }
      };
    }]);
})();