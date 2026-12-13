(function() {
  'use strict';
  angular.module('dashboard.module')
    .controller('DashboardController', ['$scope', '$interval', 'DashboardApiService', 'dashboardData', 'toastr', DashboardController]);
  function DashboardController($scope, $interval, DashboardApiService, dashboardData, toastr) {
    const vm = this;
    vm.dashboardData = dashboardData;
    vm.loading = false;
    vm.refreshData = function() {
      vm.loading = true;
      DashboardApiService.clearCache();
      DashboardApiService.getDashboardData().then(function(data) {
        vm.dashboardData = data;
        vm.loading = false;
        toastr.success('Dashboard refreshed successfully');
      }).catch(function(error) {
        vm.loading = false;
        toastr.error('Failed to refresh dashboard');
      });
    };
    const refreshInterval = $interval(function() {
      DashboardApiService.clearCache();
      DashboardApiService.getDashboardData().then(function(data) {
        vm.dashboardData = data;
      });
    }, 60000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }
})();