(function() {
  'use strict';
  angular.module('app.analytics').controller('AnalyticsDashboardController', ['VisualizationService', 'DataAggregationService', 'TransactionDataFactory', function(VisualizationService, DataAggregationService, TransactionDataFactory) {
    var vm = this;
    vm.chartConfig = null;
    vm.aggregatedData = [];
    vm.isLoading = true;
    vm.error = null;
    vm.filterByCategory = function(category) {
      var filtered = vm.aggregatedData.filter(function(item) {
        return item.category === category;
      });
      vm.chartConfig = VisualizationService.generateChartConfig(filtered, 'bar');
    };
    TransactionDataFactory.getTransactions().then(function(transactions) {
      vm.aggregatedData = DataAggregationService.aggregateByCategory(transactions);
      vm.chartConfig = VisualizationService.generateChartConfig(vm.aggregatedData, 'bar');
      vm.isLoading = false;
    }, function(error) {
      vm.error = 'Failed to load analytics data';
      vm.isLoading = false;
    });
  }]);
})();