(function() {
  'use strict';
  angular.module('transactionAnalytics').controller('AnalyticsController', ['AnalyticsService', 'TransactionDataFactory', 'CategoryClassificationService', '$scope', function(AnalyticsService, TransactionDataFactory, CategoryClassificationService, $scope) {
    const vm = this;
    vm.transactions = [];
    vm.categorySpending = [];
    vm.loading = true;
    vm.error = null;
    vm.selectedCategory = null;
    vm.categories = CategoryClassificationService.getCategories();
    vm.chartData = null;
    vm.init = function() {
      TransactionDataFactory.fetchTransactions().then(function(transactionArray) {
        const classifiedTransactions = CategoryClassificationService.classifyTransactions(transactionArray);
        vm.transactions = classifiedTransactions;
        vm.categorySpending = AnalyticsService.aggregateByCategory(classifiedTransactions);
        vm.prepareChartData();
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.prepareChartData = function() {
      vm.chartData = {
        labels: vm.categorySpending.map(cat => cat.category),
        datasets: [{
          data: vm.categorySpending.map(cat => cat.totalAmount),
          backgroundColor: [
            '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
            '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
          ]
        }]
      };
    };
    vm.filterByCategory = function(category) {
      vm.selectedCategory = category;
    };
    vm.clearFilter = function() {
      vm.selectedCategory = null;
    };
    vm.getFilteredTransactions = function() {
      if (!vm.selectedCategory) {
        return vm.transactions;
      }
      return vm.transactions.filter(tx => tx.category === vm.selectedCategory);
    };
    vm.init();
  }]);
})();