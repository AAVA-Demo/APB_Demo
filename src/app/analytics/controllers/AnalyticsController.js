(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .controller('AnalyticsController', ['TransactionService', 'CategoryAnalysisService', 'FilterSortService', '$scope', AnalyticsController]);
  function AnalyticsController(TransactionService, CategoryAnalysisService, FilterSortService, $scope) {
    var vm = this;
    vm.transactions = [];
    vm.categoryData = [];
    vm.loading = true;
    vm.error = null;
    vm.filterCriteria = {
      startDate: null,
      endDate: null,
      categories: [],
      minAmount: null,
      maxAmount: null,
      sortBy: 'date',
      sortOrder: 'desc'
    };
    vm.allCategories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    vm.applyFilters = function() {
      loadTransactions();
    };
    vm.resetFilters = function() {
      vm.filterCriteria = {
        startDate: null,
        endDate: null,
        categories: [],
        minAmount: null,
        maxAmount: null,
        sortBy: 'date',
        sortOrder: 'desc'
      };
      loadTransactions();
    };
    function loadTransactions() {
      vm.loading = true;
      TransactionService.getTransactions(vm.filterCriteria).then(function(transactions) {
        vm.transactions = transactions;
        vm.categoryData = CategoryAnalysisService.analyzeByCategory(transactions);
        vm.loading = false;
        $scope.$broadcast('categoryDataUpdated', vm.categoryData);
      }).catch(function(error) {
        vm.error = 'Failed to load transactions. Please try again.';
        vm.loading = false;
      });
    }
    loadTransactions();
  }
})();