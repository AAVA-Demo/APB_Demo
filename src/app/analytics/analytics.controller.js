(function() {
  'use strict';
  angular.module('spendingAnalytics').controller('AnalyticsController', ['$scope', '$filter', 'TransactionDataFactory', 'AggregationService', 'VisualizationService', function($scope, $filter, TransactionDataFactory, AggregationService, VisualizationService) {
    const vm = this;
    vm.chartData = {};
    vm.trends = [];
    vm.loading = true;
    TransactionDataFactory.getCategorizedTransactions({months: 12}).$promise.then(function(transactions) {
      vm.trends = AggregationService.calculateTrends(transactions);
      const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      const categoryTotals = categories.map(cat => {
        const catTransactions = transactions.filter(t => t.category === cat);
        return {category: cat, totalAmount: catTransactions.reduce((sum, t) => sum + t.amount, 0)};
      });
      vm.chartData = VisualizationService.prepareChartData(categoryTotals);
      vm.loading = false;
    }).catch(function() {
      vm.loading = false;
    });
  }]);
})();