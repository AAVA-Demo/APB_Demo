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
          format: '@'
        },
        template: '<div class="kpi-card panel panel-default">' +
                  '  <div class="panel-body">' +
                  '    <div class="kpi-icon"><i class="glyphicon" ng-class="icon"></i></div>' +
                  '    <div class="kpi-content">' +
                  '      <h4 class="kpi-label">{{ label }}</h4>' +
                  '      <h2 class="kpi-value" ng-if="format === \'currency\'">{{ value | currency }}</h2>' +
                  '      <h2 class="kpi-value" ng-if="format === \'number\'">{{ value | number:0 }}</h2>' +
                  '      <h2 class="kpi-value" ng-if="format === \'percent\'">{{ value | number:2 }}%</h2>' +
                  '      <h2 class="kpi-value" ng-if="!format">{{ value }}</h2>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
        }
      };
    }]);
})();