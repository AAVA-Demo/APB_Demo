(function() {
  'use strict';
  angular.module('creditCardApp.spendingAnalytics')
    .controller('SpendingAnalyticsController', ['$scope', 'TransactionDataService', 'AnalyticsComputeService', function($scope, TransactionDataService, AnalyticsComputeService) {
      var vm = this;
      vm.categoryData = [];
      vm.monthlyTrends = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCategory = null;
      vm.filteredTransactions = [];
      function init() {
        TransactionDataService.getTransactions(12).then(function(transactions) {
          vm.transactions = transactions;
          vm.categoryData = AnalyticsComputeService.computeCategorySpending(transactions);
          vm.monthlyTrends = AnalyticsComputeService.computeMonthlyTrends(transactions);
          vm.loading = false;
          $scope.$broadcast('categoryDataReady', vm.categoryData);
          $scope.$broadcast('monthlyTrendsReady', vm.monthlyTrends);
        }, function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
      }
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
        vm.filteredTransactions = vm.transactions.filter(function(txn) {
          return txn.category === category;
        });
      };
      vm.clearFilter = function() {
        vm.selectedCategory = null;
        vm.filteredTransactions = [];
      };
      init();
    }]);
})();