(function() {
  'use strict';
  angular.module('app.dashboard').controller('DashboardController', ['DashboardService', 'AuthService', '$scope', '$interval', function(DashboardService, AuthService, $scope, $interval) {
    var vm = this;
    vm.dashboardKPIs = {};
    vm.loading = true;
    vm.error = null;
    function init() {
      var authData = AuthService.verifyAuthentication();
      if (authData && authData.userId) {
        loadDashboard(authData.userId);
        $interval(function() {
          loadDashboard(authData.userId);
        }, 30000);
      } else {
        vm.error = 'Authentication failed';
        vm.loading = false;
      }
    }
    function loadDashboard(userId) {
      vm.loading = true;
      DashboardService.loadKPIs(userId).then(function(kpis) {
        vm.dashboardKPIs = kpis;
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
    init();
  }]);
})();