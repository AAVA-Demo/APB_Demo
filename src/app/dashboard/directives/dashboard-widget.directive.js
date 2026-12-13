(function() {
  'use strict';
  angular.module('app.dashboard')
    .directive('dashboardWidget', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        transclude: true,
        scope: {
          loading: '=',
          error: '='
        },
        template: '<div class="dashboard-widget">' +
                  '  <div ng-if="loading" class="text-center"><i class="glyphicon glyphicon-refresh spinning"></i> Loading...</div>' +
                  '  <div ng-if="error" class="alert alert-danger">{{ error }}</div>' +
                  '  <div ng-if="!loading && !error" ng-transclude></div>' +
                  '</div>'
      };
    }]);
})();