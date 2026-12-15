(function() {
  'use strict';
  angular.module('dashboardModule').directive('dashboardLoader', [function() {
    return {
      restrict: 'E',
      template: '<div class="loader"><div class="spinner"></div><p>Loading dashboard...</p></div>'
    };
  }]);
})();