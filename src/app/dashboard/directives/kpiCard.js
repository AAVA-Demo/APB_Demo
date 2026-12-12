(function() {
  'use strict';
  angular.module('creditCard.dashboard').directive('kpiCard', ['KPI_CONFIG', function(KPI_CONFIG) {
    return {
      restrict: 'E',
      scope: {
        label: '@',
        value: '=',
        iconKey: '@'
      },
      template: '<div class="kpi-card panel panel-default"><div class="panel-body"><div class="kpi-icon"><span class="glyphicon" ng-class="iconClass"></span></div><div class="kpi-content"><h4>{{label}}</h4><h2>{{value | currency}}</h2></div></div></div>',
      link: function(scope) {
        scope.iconClass = KPI_CONFIG.icons[scope.iconKey] || 'glyphicon-question-sign';
      }
    };
  }]);
})();