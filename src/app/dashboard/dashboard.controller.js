(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['$scope', 'DataAggregationService', 'DataRefreshService', function($scope, DataAggregationService, DataRefreshService) {
      const vm = this;
      vm.kpiData = {
        monthlySpend: 0,
        totalCreditLimit: 0,
        availableCredit: 0,
        outstandingAmount: 0
      };
      vm.loading = true;
      vm.error = null;
      function loadKpiData() {
        vm.loading = true;
        DataAggregationService.aggregateKpiData()
          .then(function(data) {
            vm.kpiData = data;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
      }
      DataRefreshService.startRefresh(loadKpiData, 45000);
      $scope.$on('$destroy', function() {
        DataRefreshService.stopRefresh();
      });
    }]);
})();