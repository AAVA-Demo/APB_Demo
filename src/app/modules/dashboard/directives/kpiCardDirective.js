(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          kpiValue: '=',
          kpiLabel: '=',
          kpiTrend: '=?'
        },
        template: '<div class="kpi-card">' +
                  '  <div class="kpi-value">{{kpiValue | currency}}</div>' +
                  '  <div class="kpi-label">{{kpiLabel}}</div>' +
                  '  <div ng-if="kpiTrend" class="kpi-trend" ng-class="{\"trend-up\": kpiTrend === \"up\", \"trend-down\": kpiTrend === \"down\"}">'+
                  '    <span ng-if="kpiTrend === \"up\"">▲ Increased</span>' +
                  '    <span ng-if="kpiTrend === \"down\"">▼ Decreased</span>' +
                  '    <span ng-if="kpiTrend === \"stable\"">— Stable</span>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();