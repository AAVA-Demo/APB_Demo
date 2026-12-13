(function() {
  'use strict';
  angular.module('app.analytics').controller('AnalyticsController', ['$scope', 'TransactionDataService', 'CategoryAggregatorFactory', function($scope, TransactionDataService, CategoryAggregatorFactory) {
    var vm = this;
    vm.categoryData = [];
    vm.monthlyTrends = [];
    vm.loading = true;
    vm.error = null;
    vm.chartLabels = [];
    vm.chartData = [];
    vm.trendLabels = [];
    vm.trendData = [];
    TransactionDataService.getTransactions().then(function(transactions) {
      vm.categoryData = CategoryAggregatorFactory.aggregateByCategory(transactions);
      vm.monthlyTrends = CategoryAggregatorFactory.aggregateByMonth(transactions);
      vm.chartLabels = vm.categoryData.map(function(c) { return c.category; });
      vm.chartData = vm.categoryData.map(function(c) { return c.totalAmount; });
      vm.trendLabels = vm.monthlyTrends.map(function(m) { return m.month; });
      vm.trendData = vm.monthlyTrends.map(function(m) { return m.totalSpend; });
      vm.loading = false;
    }).catch(function(error) {
      vm.error = 'Failed to load transaction data';
      vm.loading = false;
    });
  }]);
})();