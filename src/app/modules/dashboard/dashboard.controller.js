(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', '$q', 'CreditCardService', 'TransactionService', 'DataRefreshService', function($scope, $q, CreditCardService, TransactionService, DataRefreshService) {
      const vm = this;
      vm.kpiData = {
        totalMonthlySpend: 0,
        aggregatedCreditLimit: 0,
        aggregatedAvailableCredit: 0,
        aggregatedOutstanding: 0,
        lastUpdated: null
      };
      vm.loading = true;
      vm.error = null;
      function loadDashboardData() {
        vm.loading = true;
        vm.error = null;
        $q.all([
          CreditCardService.getAllCards(),
          TransactionService.getMonthlySpend()
        ]).then(function(results) {
          const cards = results[0];
          const monthlySpend = results[1];
          vm.kpiData.aggregatedCreditLimit = cards.reduce(function(sum, card) {
            return sum + (card.totalCreditLimit || 0);
          }, 0);
          vm.kpiData.aggregatedAvailableCredit = cards.reduce(function(sum, card) {
            return sum + (card.availableCredit || 0);
          }, 0);
          vm.kpiData.aggregatedOutstanding = cards.reduce(function(sum, card) {
            return sum + (card.outstandingAmount || 0);
          }, 0);
          vm.kpiData.totalMonthlySpend = monthlySpend.totalSpend || 0;
          vm.kpiData.lastUpdated = new Date();
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
          console.error('Dashboard load error:', error);
        });
      }
      loadDashboardData();
      const refreshInterval = DataRefreshService.startRefresh(loadDashboardData, 30000);
      $scope.$on('$destroy', function() {
        DataRefreshService.stopRefresh();
      });
    }]);
})();