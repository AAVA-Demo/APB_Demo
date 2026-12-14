(function() {
  'use strict';
  angular.module('creditDashboardModule')
    .directive('cardSummary', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          monthlySpend: '='
        },
        templateUrl: 'src/app/modules/credit-dashboard/directives/card-summary.template.html'
      };
    }]);
})();