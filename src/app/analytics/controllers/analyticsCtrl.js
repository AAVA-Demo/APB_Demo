(function() {
  'use strict';
  angular.module('creditCardApp.analytics').controller('analyticsCtrl', ['transactionService', 'categorizationService', 'aggregationService', 'creditCardService', function(transactionService, categorizationService, aggregationService, creditCardService) {
    const vm = this;
    vm.transactions = [];
    vm.categoryData = [];
    vm.trendData = [];
    vm.loading = true;
    vm.error = null;
    vm.selectedCard = null;
    vm.cards = [];
    vm.dateRange = {
      start: new Date(new Date().getFullYear(), 0, 1),
      end: new Date()
    };
    function loadAnalytics() {
      vm.loading = true;
      transactionService.getTransactions('user-123', vm.dateRange, vm.selectedCard).then(function(txns) {
        vm.transactions = categorizationService.categorizeTransactions(txns);
        const aggregated = aggregationService.aggregateByCategoryAndMonth(vm.transactions);
        vm.categoryData = aggregated.categorySpend;
        vm.trendData = aggregated.monthlyTrend;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }
    creditCardService.getCardsByUser('user-123').then(function(cards) {
      vm.cards = cards;
    });
    vm.applyFilter = function() {
      loadAnalytics();
    };
    loadAnalytics();
  }]);
})();