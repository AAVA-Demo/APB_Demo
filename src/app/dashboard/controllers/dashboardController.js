(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['$scope', 'KpiAggregationService', 'DataRefreshService', function($scope, KpiAggregationService, DataRefreshService) {
      const vm = this;
      vm.kpis = null;
      vm.isLoading = false;
      vm.errorMessage = '';
      vm.autoRefreshEnabled = true;
      vm.loadKpis = function() {
        vm.isLoading = true;
        vm.errorMessage = '';
        KpiAggregationService.getKpis()
          .then(function(kpis) {
            vm.kpis = kpis;
            vm.isLoading = false;
          })
          .catch(function(error) {
            vm.errorMessage = 'Failed to load dashboard KPIs. Please try again.';
            vm.isLoading = false;
            console.error('KPI load error:', error);
          });
      };
      vm.refreshKpis = function() {
        KpiAggregationService.invalidateCache();
        vm.loadKpis();
      };
      vm.toggleAutoRefresh = function() {
        vm.autoRefreshEnabled = !vm.autoRefreshEnabled;
        if (vm.autoRefreshEnabled) {
          DataRefreshService.startAutoRefresh();
        } else {
          DataRefreshService.stopAutoRefresh();
        }
      };
      $scope.$on('kpi:refresh', function() {
        if (vm.autoRefreshEnabled) {
          vm.refreshKpis();
        }
      });
      $scope.$on('$destroy', function() {
        DataRefreshService.stopAutoRefresh();
      });
      vm.loadKpis();
      if (vm.autoRefreshEnabled) {
        DataRefreshService.startAutoRefresh();
      }
    }]);
})();