(function() {
  'use strict';
  angular.module('creditCardApp').controller('dashboardController', ['$scope', '$interval', 'creditCardDataService', 'kpiCalculationService', function($scope, $interval, creditCardDataService, kpiCalculationService) {
    const vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    const loadDashboard = function() {
      vm.loading = true;
      vm.error = null;
      creditCardDataService.fetchCardPortfolio('user123').then(cardSummaries => {
        vm.kpis = kpiCalculationService.calculateKPIs(cardSummaries);
        vm.loading = false;
      }).catch(error => {
        vm.error = 'Failed to load dashboard data. Please try again.';
        vm.loading = false;
        vm.kpis = {monthlySpend: 0, totalCreditLimit: 0, availableCredit: 0, outstandingAmount: 0, utilizationPercentage: 0, cardCount: 0};
      });
    };
    loadDashboard();
    const refreshInterval = $interval(loadDashboard, 300000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();