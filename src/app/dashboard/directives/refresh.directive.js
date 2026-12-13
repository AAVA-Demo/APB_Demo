(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('autoRefresh', ['$interval', 'kpiService', function($interval, kpiService) {
      return {
        restrict: 'A',
        scope: {
          refreshInterval: '@',
          onRefresh: '&'
        },
        link: function(scope, element, attrs) {
          var interval = parseInt(scope.refreshInterval) || 30000;
          var refreshTimer = $interval(function() {
            if (scope.onRefresh) {
              scope.onRefresh();
            }
          }, interval);
          
          scope.$on('$destroy', function() {
            if (refreshTimer) {
              $interval.cancel(refreshTimer);
            }
          });
        }
      };
    }]);
})();