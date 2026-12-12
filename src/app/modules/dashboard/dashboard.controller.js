(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['DashboardService', '$scope', '$interval', DashboardController]);
  function DashboardController(DashboardService, $scope, $interval) {
    var vm = this;
    vm.kpiData = {};
    vm.loading = true;
    vm.error = null;
    vm.lastRefreshed = null;
    vm.refreshData = refreshData;
    activate();
    function activate() {
      loadKPIData();
      $interval(loadKPIData, 900000);
    }
    function loadKPIData() {
      vm.loading = true;
      vm.error = null;
      DashboardService.getKPIData()
        .then(function(data) {
          vm.kpiData = data;
          vm.lastRefreshed = new Date();
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
          console.error('Dashboard load error:', error);
        });
    }
    function refreshData() {
      loadKPIData();
    }
  }
})();