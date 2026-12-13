(function() {
  'use strict';
  angular.module('app.dashboard')
    .directive('refreshButton', [function() {
      return {
        restrict: 'E',
        scope: {
          onRefresh: '&',
          isLoading: '='
        },
        template: '<button class="btn btn-primary" ng-click="refresh()" ng-disabled="isLoading">' +
                  '  <i class="glyphicon glyphicon-refresh" ng-class="{\'glyphicon-refresh-animate\': isLoading}"></i>' +
                  '  {{ isLoading ? "Refreshing..." : "Refresh" }}' +
                  '</button>',
        link: function(scope, element, attrs) {
          scope.refresh = function() {
            scope.onRefresh();
          };
        }
      };
    }]);
})();