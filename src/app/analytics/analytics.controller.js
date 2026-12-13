(function() {
  'use strict';
  angular.module('creditCardApp').controller('AnalyticsController', ['AnalyticsDataService', 'TransactionService', '$scope', '$filter', function(AnalyticsDataService, TransactionService, $scope, $filter) {
    var vm = this;
    vm.transactions = [];
    vm.categoryData = [];
    vm.filteredTransactions = [];
    vm.selectedCategory = null;
    vm.loading = true;
    vm.error = null;
    vm.categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    function init() {
      TransactionService.getTransactions().then(function(transactions) {
        vm.transactions = transactions;
        vm.filteredTransactions = transactions;
        vm.categoryData = AnalyticsDataService.aggregateByCategory(transactions);
        vm.loading = false;
        $scope.$apply();
      }).catch(function(err) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
        $scope.$apply();
      });
    }
    vm.filterByCategory = function(category) {
      vm.selectedCategory = category;
      if (category) {
        vm.filteredTransactions = $filter('filter')(vm.transactions, {category: category});
      } else {
        vm.filteredTransactions = vm.transactions;
      }
    };
    vm.sortTransactions = function(field) {
      vm.filteredTransactions = $filter('orderBy')(vm.filteredTransactions, field);
    };
    init();
  }]);
})();