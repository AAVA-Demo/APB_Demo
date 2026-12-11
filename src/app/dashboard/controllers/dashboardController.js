(function() {
  'use strict';
  angular.module('dashboard.module').controller('dashboardController', DashboardController);
  DashboardController.$inject = ['kpiMonitoringService', 'authService', '$scope', '$interval'];
  function DashboardController(kpiMonitoringService, authService, $scope, $interval) {
    var vm = this;
    vm.kpiData = null;
    vm.loading = false;
    vm.error = null;
    var refreshInterval;
    init();
    function init() {
      authService.checkAuthentication().then(function() {
        loadKPIs();
        refreshInterval = $interval(function() {
          refreshKPIs();
        }, 10000);
      }).catch(function(err) {
        vm.error = 'Authentication failed';
      });
    }
    function loadKPIs() {
      vm.loading = true;
      vm.error = null;
      kpiMonitoringService.loadKPIs().then(function(data) {
        vm.kpiData = data;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load KPI data';
        vm.loading = false;
      });
    }
    function refreshKPIs() {
      kpiMonitoringService.refreshKPIs().then(function(data) {
        vm.kpiData = data;
      }).catch(function(err) {
        console.error('KPI refresh failed', err);
      });
    }
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }
})();