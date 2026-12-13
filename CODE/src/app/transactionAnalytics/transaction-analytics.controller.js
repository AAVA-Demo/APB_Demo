(function() {
  'use strict';
  angular.module('app.transactionAnalytics').controller('TransactionAnalyticsController', ['AnalyticsService', 'AggregationService', 'TransactionFactory', 'CategoryService', function(AnalyticsService, AggregationService, TransactionFactory, CategoryService) {
    var vm = this;
    vm.analyticsData = null;
    vm.isLoading = true;
    vm.error = null;
    vm.selectedCategory = null;
    vm.drillDown = function(category) {
      vm.selectedCategory = category;
      var filtered = AggregationService.filterByCategory(vm.transactions, category);
      vm.filteredTransactions = filtered;
    };
    TransactionFactory.getTransactions(100000).then(function(transactions) {
      vm.transactions = CategoryService.validateCategories(transactions);
      var aggregated = AggregationService.aggregateByCategory(vm.transactions);
      vm.analyticsData = AnalyticsService.generateAnalytics(aggregated);
      vm.isLoading = false;
    }, function(error) {
      vm.error = 'Failed to load transaction analytics';
      vm.isLoading = false;
    });
  }]);
})();