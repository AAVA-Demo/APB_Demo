(function() {
  'use strict';
  angular.module('app.dashboard').directive('refreshIndicator', function() {
    return {
      restrict: 'E',
      scope: {
        active: '='
      },
      template: '<div class="refresh-indicator" ng-class="{active: active}"><i class="fa fa-refresh fa-spin"></i> Updating...</div>'
    };
  });
})();