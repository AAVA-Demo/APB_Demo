(function() {
  'use strict';
  angular.module('creditCardApp').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        kpi: '='
      },
      templateUrl: 'src/app/dashboard/views/kpi-card.html',
      link: function(scope, element, attrs) {
        scope.getTrendClass = function() {
          return 'trend-' + scope.kpi.trend;
        };
      }
    };
  }]);
})();