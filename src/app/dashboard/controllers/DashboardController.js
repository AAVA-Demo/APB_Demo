(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['DashboardService', '$scope', '$interval', 'NotificationService', function(DashboardService, $scope, $interval, NotificationService) {
    const vm = this;
    vm.kpis = {};
    vm.loading = true;
    function loadKPIs() {
      DashboardService.getKPIs().then(function(data) {
        vm.kpis = data;
        vm.loading = false;
      }).catch(function(error) {
        NotificationService.showError('Failed to load dashboard KPIs');
        vm.loading = false;
      });
    }
    loadKPIs();
    const refreshInterval = $interval(loadKPIs, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();