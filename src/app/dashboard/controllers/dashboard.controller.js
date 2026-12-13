(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['DashboardService', 'DataRefreshService', 'AuthService', '$scope', DashboardController]);

  function DashboardController(DashboardService, DataRefreshService, AuthService, $scope) {
    var vm = this;
    vm.kpiData = null;
    vm.loading = true;
    vm.error = null;
    var userId = 'user123';

    vm.init = function() {
      AuthService.validateSession()
        .then(function() {
          return vm.loadKPIData();
        })
        .then(function() {
          DataRefreshService.startAutoRefresh(vm.loadKPIData, 60);
        })
        .catch(function(error) {
          vm.error = 'Authentication failed. Please login again.';
          vm.loading = false;
        });
    };

    vm.loadKPIData = function() {
      vm.loading = true;
      return DashboardService.getKPIData(userId)
        .then(function(data) {
          vm.kpiData = data;
          vm.loading = false;
          vm.error = null;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data.';
          vm.loading = false;
        });
    };

    $scope.$on('$destroy', function() {
      DataRefreshService.stopAutoRefresh();
    });

    vm.init();
  }
})();