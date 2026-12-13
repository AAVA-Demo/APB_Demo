(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', 'TransactionDataService', 'CategorizationService', AnalyticsController]);
  function AnalyticsController($scope, TransactionDataService, CategorizationService) {
    const vm = this;
    vm.categorySpending = [];
    vm.monthlyTrend = [];
    vm.loading = true;
    vm.error = null;
    vm.topCategory = null;
    function init() {
      TransactionDataService.getTransactions(12)
        .then(function(transactions) {
          vm.categorySpending = CategorizationService.categorize(transactions);
          vm.monthlyTrend = CategorizationService.calculateMonthlyTrend(transactions);
          identifyTopCategory();
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
    }
    function identifyTopCategory() {
      if (vm.categorySpending.length > 0) {
        const sorted = vm.categorySpending.slice().sort((a, b) => b.totalAmount - a.totalAmount);
        vm.topCategory = sorted[0];
        const totalSpend = vm.categorySpending.reduce((sum, cat) => sum + cat.totalAmount, 0);
        vm.topCategory.percentage = totalSpend > 0 ? (vm.topCategory.totalAmount / totalSpend * 100).toFixed(1) : 0;
      }
    }
    init();
  }
})();