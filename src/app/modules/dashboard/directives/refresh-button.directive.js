(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').directive('refreshButton', ['$interval', function($interval) {
    return {
      restrict: 'E',
      scope: {
        onRefresh: '&',
        autoRefresh: '='
      },
      template: '<button class="btn btn-primary refresh-btn" ng-click="refresh()" ng-disabled="loading"><i class="fa fa-refresh" ng-class="{\"fa-spin\": loading}"></i> Refresh</button>',
      link: function(scope) {
        scope.loading = false;
        var autoRefreshInterval;
        scope.refresh = function() {
          scope.loading = true;
          scope.onRefresh().finally(function() {
            scope.loading = false;
          });
        };
        if (scope.autoRefresh) {
          autoRefreshInterval = $interval(scope.refresh, 30000);
        }
        scope.$on('$destroy', function() {
          if (autoRefreshInterval) {
            $interval.cancel(autoRefreshInterval);
          }
        });
      }
    };
  }]);
})();