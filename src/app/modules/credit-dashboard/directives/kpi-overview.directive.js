(function() {
  'use strict';
  angular.module('creditDashboardModule')
    .directive('kpiOverview', [function() {
      return {
        restrict: 'E',
        scope: {
          kpiSummary: '='
        },
        templateUrl: 'src/app/modules/credit-dashboard/directives/kpi-overview.template.html'
      };
    }]);
})();