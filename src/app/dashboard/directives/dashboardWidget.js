(function() {
  'use strict';
  angular.module('creditCardDashboard').directive('dashboardWidget', [function() {
    return {
      restrict: 'E',
      transclude: true,
      template: '<div class="dashboard-widget" ng-transclude></div>'
    };
  }]);
})();