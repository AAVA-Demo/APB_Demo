(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsDashboardController', ['$scope', '$filter', 'TransactionDataService', 'AnalyticsEngineFactory', function($scope, $filter, TransactionDataService, AnalyticsEngineFactory) {
      const vm = this;
      vm.transactions = [];
      vm.categorySpending = [];
      vm.monthlyTrends = [];
      vm.isLoading = false;
      vm.error = null;
      vm.selectedCategory = null;
      vm.dateRange = {
        from: new Date(new Date().setMonth(new Date().getMonth() - 6)),
        to: new Date()
      };
      vm.loadAnalytics = function() {
        vm.isLoading = true;
        vm.error = null;
        TransactionDataService.getTransactions(vm.dateRange)
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.categorySpending = AnalyticsEngineFactory.aggregateByCategory(transactions);
            vm.monthlyTrends = AnalyticsEngineFactory.calculateMonthlyTrends(transactions);
            vm.isLoading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.isLoading = false;
          });
      };
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
      };
      vm.clearFilter = function() {
        vm.selectedCategory = null;
      };
      vm.loadAnalytics();
    }]);
})();