(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', 'KPICalculationService', 'CreditCardDataFactory', 'DashboardRefreshService', 'kpiData', DashboardController]);
  function DashboardController($scope, KPICalculationService, CreditCardDataFactory, DashboardRefreshService, kpiData) {
    var vm = this;
    vm.kpis = kpiData || {};
    vm.loading = false;
    vm.error = null;
    vm.refreshKPIs = function() {
      vm.loading = true;
      vm.error = null;
      KPICalculationService.calculateKPIs()
        .then(function(data) {
          vm.kpis = data;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load KPI data. Please try again.';
          vm.loading = false;
        });
    };
    DashboardRefreshService.startAutoRefresh(function() {
      vm.refreshKPIs();
    });
    $scope.$on('$destroy', function() {
      DashboardRefreshService.stopAutoRefresh();
    });
    if (!vm.kpis || Object.keys(vm.kpis).length === 0) {
      vm.refreshKPIs();
    }
  }
})();