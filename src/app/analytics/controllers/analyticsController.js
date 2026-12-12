(function() {
  'use strict';
  angular.module('creditCard.analytics').controller('AnalyticsController', ['$scope', 'TransactionService', 'ChartService', function($scope, TransactionService, ChartService) {
    const vm = this;
    vm.transactions = [];
    vm.categoryChartData = null;
    vm.trendChartData = null;
    vm.loading = true;
    vm.error = null;
    TransactionService.getMockTransactions(12).then(function(transactions) {
      vm.transactions = transactions;
      vm.categoryChartData = ChartService.prepareChartData(transactions);
      vm.trendChartData = ChartService.prepareMonthlyTrendData(transactions);
      vm.loading = false;
    }).catch(function(error) {
      vm.error = 'Failed to load transactions';
      vm.loading = false;
    });
  }]);
})();