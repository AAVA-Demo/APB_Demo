(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('refreshIndicator', ['$filter', function($filter) {
      return {
        restrict: 'E',
        scope: {
          lastRefresh: '=',
          onRefresh: '&'
        },
        template: '<span class="refresh-indicator">' +
                  '  <small ng-if="lastRefresh">Last updated: {{lastRefresh | date:"short"}}</small>' +
                  '  <button class="btn btn-xs btn-default" ng-click="refresh()" title="Refresh Now">' +
                  '    <span class="glyphicon glyphicon-refresh"></span>' +
                  '  </button>' +
                  '</span>',
        link: function(scope, element, attrs) {
          scope.refresh = function() {
            scope.onRefresh();
          };
        }
      };
    }]);
})();