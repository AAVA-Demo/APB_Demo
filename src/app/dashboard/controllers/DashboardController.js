(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KPIService', 'RefreshService', DashboardController]);
  function DashboardController($scope, $interval, KPIService, RefreshService) {
    var vm = this;
    vm.kpiData = {};
    vm.cardSummaries = [];
    vm.isLoading = false;
    vm.lastRefreshTime = null;
    vm.autoRefreshEnabled = true;
    vm.errorMessage = '';
    vm.loadKPIData = function() {
      vm.isLoading = true;
      vm.errorMessage = '';
      KPIService.getKPIData()
        .then(function(data) {
          vm.kpiData = data;
          vm.lastRefreshTime = new Date();
          vm.isLoading = false;
        })
        .catch(function(error) {
          vm.errorMessage = 'Failed to load dashboard data. Please try again.';
          vm.isLoading = false;
        });
    };
    vm.toggleAutoRefresh = function() {
      vm.autoRefreshEnabled = !vm.autoRefreshEnabled;
      if (vm.autoRefreshEnabled) {
        RefreshService.startAutoRefresh(60, vm.loadKPIData);
      } else {
        RefreshService.stopAutoRefresh();
      }
    };
    vm.manualRefresh = function() {
      vm.loadKPIData();
    };
    function init() {
      vm.loadKPIData();
      RefreshService.startAutoRefresh(60, vm.loadKPIData);
    }
    $scope.$on('$destroy', function() {
      RefreshService.stopAutoRefresh();
    });
    init();
  }
})();