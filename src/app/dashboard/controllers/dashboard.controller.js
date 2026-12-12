(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['AggregationService', 'CardDataService', 'AuthService', 'DashboardRefreshService', '$scope', function(AggregationService, CardDataService, AuthService, DashboardRefreshService, $scope) {
      const vm = this;
      vm.dashboardData = null;
      vm.loading = true;
      vm.error = null;
      vm.refresh = refresh;
      init();
      function init() {
        loadDashboardData();
      }
      function loadDashboardData() {
        vm.loading = true;
        vm.error = null;
        AggregationService.getDashboardData()
          .then(function(data) {
            vm.dashboardData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      }
      function refresh() {
        DashboardRefreshService.refresh();
        loadDashboardData();
      }
    }]);
})();