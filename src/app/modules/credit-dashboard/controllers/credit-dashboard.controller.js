(function() {
  'use strict';
  angular.module('creditDashboardModule')
    .controller('CreditDashboardController', ['CardService', 'TransactionService', 'KpiService', '$scope', function(CardService, TransactionService, KpiService, $scope) {
      var vm = this;
      vm.cards = [];
      vm.transactions = [];
      vm.kpiSummary = {};
      vm.loading = true;
      vm.error = null;
      activate();
      function activate() {
        loadDashboardData();
      }
      function loadDashboardData() {
        vm.loading = true;
        vm.error = null;
        var userId = 'currentUser';
        CardService.getUserCards(userId)
          .then(function(cards) {
            vm.cards = cards || [];
            return TransactionService.getRecentTransactions(userId);
          })
          .then(function(transactions) {
            vm.transactions = transactions || [];
            vm.kpiSummary = KpiService.computePortfolioKpis(vm.cards, vm.transactions);
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
            console.error('Dashboard load error:', error);
          });
      }
    }]);
})();