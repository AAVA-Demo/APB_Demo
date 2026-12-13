(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', 'TransactionService', 'SpendingAggregationService', 'DashboardKpiService', function($scope, TransactionService, SpendingAggregationService, DashboardKpiService) {
      const vm = this;
      vm.categoryData = [];
      vm.monthlyTrendData = [];
      vm.cardSpendData = [];
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        TransactionService.getTransactions().then(function(transactions) {
          vm.categoryData = SpendingAggregationService.aggregateByCategory(transactions);
          vm.monthlyTrendData = SpendingAggregationService.aggregateByMonth(transactions);
          vm.cardSpendData = SpendingAggregationService.aggregateByCard(transactions);
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
      };
      vm.init();
    }]);
})();