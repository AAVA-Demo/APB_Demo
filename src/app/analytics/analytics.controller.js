(function() {
  'use strict';
  angular.module('app.analytics').controller('AnalyticsController', AnalyticsController);
  AnalyticsController.$inject = ['TransactionDataFactory', 'TransactionCategorizationService', 'SpendingTrendsService', '$scope'];
  function AnalyticsController(TransactionDataFactory, TransactionCategorizationService, SpendingTrendsService, $scope) {
    var vm = this;
    vm.loading = true;
    vm.error = null;
    vm.categoryData = [];
    vm.trendData = [];
    vm.transactions = [];
    activate();
    function activate() {
      loadAnalytics();
    }
    function loadAnalytics() {
      vm.loading = true;
      vm.error = null;
      TransactionDataFactory.fetchTransactions({ months: 12 }).then(function(transactions) {
        vm.transactions = transactions;
        vm.categoryData = TransactionCategorizationService.categorizeAndAggregate(transactions);
        vm.trendData = SpendingTrendsService.calculateMonthlyTrends(transactions);
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
      });
    }
  }
})();