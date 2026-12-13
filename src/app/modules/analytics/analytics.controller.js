(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['TransactionDataService', 'CategorizationService', 'InsightsService', '$scope', AnalyticsController]);
  function AnalyticsController(TransactionDataService, CategorizationService, InsightsService, $scope) {
    var vm = this;
    vm.transactions = [];
    vm.categorySpending = [];
    vm.monthlyTrends = [];
    vm.loading = true;
    vm.error = null;
    init();
    function init() {
      loadAnalytics();
    }
    function loadAnalytics() {
      vm.loading = true;
      vm.error = null;
      TransactionDataService.getTransactions()
        .then(function(transactions) {
          vm.transactions = transactions;
          var categorizedTransactions = CategorizationService.validateCategories(transactions);
          return InsightsService.generateCategoryInsights(categorizedTransactions);
        })
        .then(function(insights) {
          vm.categorySpending = insights.categorySpending;
          vm.monthlyTrends = insights.monthlyTrends;
          $scope.categorySpending = insights.categorySpending;
          $scope.monthlyTrends = insights.monthlyTrends;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
    }
  }
})();