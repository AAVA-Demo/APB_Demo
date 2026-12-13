(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .directive('dashboardGrid', [function() {
      return {
        restrict: 'E',
        transclude: true,
        template: '<div class="row dashboard-grid" ng-transclude></div>'
      };
    }]);
})();