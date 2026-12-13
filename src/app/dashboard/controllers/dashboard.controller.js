(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', 'KpiDataService', 'DataRefreshService', function($scope, KpiDataService, DataRefreshService) {
      const vm = this;
      vm.kpiMetrics = {};
      vm.loading = true;
      vm.error = null;
      vm.lastUpdated = null;
      function loadKpiData() {
        vm.loading = true;
        KpiDataService.getKpiMetrics()
          .then(function(data) {
            vm.kpiMetrics = data;
            vm.lastUpdated = new Date();
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      }
      loadKpiData();
      DataRefreshService.startAutoRefresh(loadKpiData, 30000);
      $scope.$on('$destroy', function() {
        DataRefreshService.stopAutoRefresh();
      });
    }]);
})();