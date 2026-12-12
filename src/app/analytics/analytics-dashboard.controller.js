(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsDashboardController', AnalyticsDashboardController);
  AnalyticsDashboardController.$inject = ['TransactionDataService', 'CategorizationService', '$scope'];
  function AnalyticsDashboardController(TransactionDataService, CategorizationService, $scope) {
    var vm = this;
    vm.monthlyTrends = [];
    vm.categoryBreakdown = [];
    vm.loading = true;
    vm.error = null;
    vm.selectedCategory = null;
    vm.filteredTransactions = [];
    init();
    function init() {
      var dateRange = {from: '2023-01-01', to: '2024-12-31'};
      TransactionDataService.getTransactionHistory(dateRange).then(function(transactions) {
        vm.transactions = transactions;
        generateMonthlyTrends(transactions);
        return CategorizationService.getCategoryBreakdown(transactions);
      }).then(function(breakdown) {
        vm.categoryBreakdown = breakdown;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }
    function generateMonthlyTrends(transactions) {
      var monthlyData = {};
      transactions.forEach(function(t) {
        var date = new Date(t.transactionDate);
        var key = date.getFullYear() + '-' + (date.getMonth() + 1);
        if (!monthlyData[key]) {
          monthlyData[key] = {month: key, year: date.getFullYear(), totalSpend: 0, transactionCount: 0};
        }
        monthlyData[key].totalSpend += t.amount;
        monthlyData[key].transactionCount++;
      });
      vm.monthlyTrends = Object.values(monthlyData).sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
    }
    vm.onCategoryClick = function(category) {
      vm.selectedCategory = category;
      TransactionDataService.getTransactionsByCategory(category).then(function(transactions) {
        vm.filteredTransactions = transactions;
      });
    };
  }
})();