(function() {
  'use strict';
  angular.module('app.analytics').controller('AnalyticsController', ['TransactionService', 'CategorizationService', 'AggregationService', '$scope', '$filter', function(TransactionService, CategorizationService, AggregationService, $scope, $filter) {
    var vm = this;
    vm.categoryData = [];
    vm.monthlyTrends = [];
    vm.loading = true;
    vm.error = null;
    vm.selectedCategory = null;
    vm.init = function() {
      var endDate = new Date();
      var startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 12);
      TransactionService.getTransactions(startDate.toISOString(), endDate.toISOString()).then(function(transactions) {
        var categorized = CategorizationService.categorizeTransactions(transactions);
        vm.categoryData = AggregationService.aggregateByCategory(categorized);
        vm.monthlyTrends = AggregationService.aggregateByMonth(categorized);
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
      });
    };
    vm.filterByCategory = function(category) {
      vm.selectedCategory = category;
    };
    vm.init();
  }]);
})();