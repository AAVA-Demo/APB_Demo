(function() {
  'use strict';
  angular.module('creditCard.dashboard').controller('DashboardController', DashboardController);
  DashboardController.$inject = ['KpiCalculationService', 'AuthService', '$scope'];
  function DashboardController(KpiCalculationService, AuthService, $scope) {
    const vm = this;
    vm.kpis = {};
    vm.isLoading = false;
    vm.refreshKpis = refreshKpis;
    init();
    function init() {
      if (!AuthService.isAuthenticated()) {
        return;
      }
      loadKpis();
    }
    function loadKpis() {
      vm.isLoading = true;
      const userId = AuthService.getUserId();
      KpiCalculationService.calculateKpis(userId).then(function(kpis) {
        vm.kpis = kpis;
        vm.isLoading = false;
        $scope.$apply();
      }).catch(function(error) {
        console.error('Error loading KPIs:', error);
        vm.isLoading = false;
        $scope.$apply();
      });
    }
    function refreshKpis() {
      loadKpis();
    }
  }
})();