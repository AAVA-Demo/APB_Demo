(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('AnalyticsController', ['$scope', '$q', 'SpendingAnalyticsService', 'CategoryFilterFactory', 'ChartConfigFactory', function($scope, $q, SpendingAnalyticsService, CategoryFilterFactory, ChartConfigFactory) {
      var vm = this;
      vm.categoryData = [];
      vm.trendData = [];
      vm.cardData = [];
      vm.loading = true;
      vm.error = null;
      vm.categoryChartLabels = [];
      vm.categoryChartData = [];
      vm.categoryChartOptions = ChartConfigFactory.getPieChartConfig().options;
      vm.trendChartLabels = [];
      vm.trendChartData = [[]];
      vm.trendChartSeries = ['Total Spend'];
      vm.trendChartOptions = ChartConfigFactory.getLineChartConfig().options;
      vm.cardChartLabels = [];
      vm.cardChartData = [[]];
      vm.cardChartSeries = ['Card Spending'];
      vm.cardChartOptions = ChartConfigFactory.getBarChartConfig().options;
      vm.selectedCategories = [];
      function loadAnalyticsData() {
        vm.loading = true;
        vm.error = null;
        $q.all([
          SpendingAnalyticsService.getCategorySpending(),
          SpendingAnalyticsService.getMonthlyTrends(),
          SpendingAnalyticsService.getCardWiseSpending()
        ]).then(function(results) {
          vm.categoryData = results[0];
          vm.trendData = results[1];
          vm.cardData = results[2];
          processChartData();
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
          console.error('Analytics load error:', error);
        });
      }
      function processChartData() {
        vm.categoryChartLabels = vm.categoryData.map(function(item) { return item.category; });
        vm.categoryChartData = vm.categoryData.map(function(item) { return item.amount; });
        vm.trendChartLabels = vm.trendData.map(function(item) { return item.month; });
        vm.trendChartData = [vm.trendData.map(function(item) { return item.totalSpend; })];
        vm.cardChartLabels = vm.cardData.map(function(item) { return item.cardName; });
        vm.cardChartData = [vm.cardData.map(function(item) { return item.totalSpend; })];
      }
      vm.applyFilters = function() {
        var filteredCategory = CategoryFilterFactory.filterByCategory(vm.categoryData, vm.selectedCategories);
        vm.categoryChartLabels = filteredCategory.map(function(item) { return item.category; });
        vm.categoryChartData = filteredCategory.map(function(item) { return item.amount; });
      };
      loadAnalyticsData();
    }]);
})();