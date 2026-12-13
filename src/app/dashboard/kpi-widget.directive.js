(function() {
  'use strict';
  angular.module('creditCardApp').directive('kpiWidget', [function() {
    return {
      restrict: 'E',
      scope: {
        label: '=',
        value: '=',
        format: '='
      },
      template: '<div class="panel panel-primary kpi-widget"><div class="panel-body"><h4>{{ label }}</h4><h2 ng-if="format === \'currency\'">{{ value | currency }}</h2><h2 ng-if="format !== \'currency\'">{{ value }}</h2></div></div>'
    };
  }]);
})();