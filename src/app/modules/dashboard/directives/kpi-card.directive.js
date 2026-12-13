(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        metric: '='
      },
      template: '<div class="kpi-card"><div class="kpi-value">{{metric.unit}}{{metric.value | number:0}}</div><div class="kpi-label">{{metric.label}}</div><div class="kpi-trend" ng-class="metric.trend"><i class="fa" ng-class="{\"fa-arrow-up\": metric.trend === \"up\", \"fa-arrow-down\": metric.trend === \"down\", \"fa-minus\": metric.trend === \"neutral\"}"></i> {{metric.trendText}}</div></div>'
    };
  }]);
})();