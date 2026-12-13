(function() {
  'use strict';
  angular.module('creditCardApp.analytics').controller('AnalyticsController', ['TransactionCategorizationService', 'VisualizationService', function(TransactionCategorizationService, VisualizationService) {
    const vm = this;
    vm.categorySpend = [];
    vm.chartData = null;
    vm.monthlyTrends = [];
    vm.trendChartData = null;
    vm.loading = true;
    vm.error = null;
    vm.selectedCategory = null;
    vm.init = function() {
      TransactionCategorizationService.getCategorySpend().then(function(categorySpend) {
        vm.categorySpend = categorySpend;
        vm.chartData = VisualizationService.prepareChartData(categorySpend, 'pie');
        return TransactionCategorizationService.getMonthlyTrends();
      }).then(function(trends) {
        vm.monthlyTrends = trends;
        vm.trendChartData = VisualizationService.prepareChartData(trends, 'line');
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    };
    vm.updateFilter = function(category) {
      vm.selectedCategory = category;
      let filteredData = vm.categorySpend;
      if (category) {
        filteredData = vm.categorySpend.filter(function(item) {
          return item.category === category;
        });
      }
      vm.chartData = VisualizationService.prepareChartData(filteredData, 'pie');
    };
    vm.init();
  }]);
})();