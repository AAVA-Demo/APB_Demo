(function() {
  'use strict';
  angular.module('creditCardApp').controller('DashboardController', ['$scope', 'KPICalculationService', 'CreditCardDataFactory', 'DataRefreshService', DashboardController]);
  function DashboardController($scope, KPICalculationService, CreditCardDataFactory, DataRefreshService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    function loadDashboard() {
      CreditCardDataFactory.getCards().then(function(cards) {
        vm.kpis = KPICalculationService.calculateKPIs(cards);
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
    loadDashboard();
    DataRefreshService.startPolling();
    $scope.$on('data:refreshed', function(event, cards) {
      vm.kpis = KPICalculationService.calculateKPIs(cards);
    });
    $scope.$on('$destroy', function() {
      DataRefreshService.stopPolling();
    });
  }
})();