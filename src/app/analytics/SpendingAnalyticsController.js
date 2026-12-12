(function() {
  'use strict';
  angular.module('analyticsModule').controller('SpendingAnalyticsController', ['TransactionDataService', 'CategoryClassificationFactory', 'TrendAnalysisService', 'VisualizationService', function(TransactionDataService, CategoryClassificationFactory, TrendAnalysisService, VisualizationService) {
    var vm = this;
    vm.categoryData = {};
    vm.trendData = {};
    vm.categoryBreakdown = [];
    vm.loading = true;
    TransactionDataService.getTransactions().then(function(transactions) {
      var classified = CategoryClassificationFactory.classifyTransactions(transactions);
      vm.categoryBreakdown = CategoryClassificationFactory.aggregateByCategory(classified);
      vm.categoryData = VisualizationService.prepareCategoryChartData(vm.categoryBreakdown);
      var trends = TrendAnalysisService.computeMonthlyTrends(classified);
      vm.trendData = VisualizationService.prepareTrendChartData(trends);
      vm.loading = false;
    }).catch(function(error) {
      vm.error = 'Failed to load analytics data';
      vm.loading = false;
    });
  }]);
})();