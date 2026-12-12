(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('SpendingAnalyticsController', ['$scope', 'AnalyticsDataService', 'TrendCalculationFactory', 'NotificationService', function($scope, AnalyticsDataService, TrendCalculationFactory, NotificationService) {
      const vm = this;
      vm.categoryData = [];
      vm.trendData = [];
      vm.totalSpend = 0;
      vm.loading = true;
      vm.stats = {};
      vm.init = function() {
        vm.loadAnalytics();
      };
      vm.loadAnalytics = function() {
        vm.loading = true;
        AnalyticsDataService.getSpendingAnalytics(12)
          .then(function(data) {
            vm.categoryData = data.currentMonthSpending;
            vm.trendData = data.monthlyTrends;
            vm.totalSpend = data.totalSpend;
            vm.calculateStats();
            vm.loading = false;
          })
          .catch(function(error) {
            NotificationService.showError('Failed to load analytics data');
            vm.loading = false;
          });
      };
      vm.calculateStats = function() {
        vm.stats.averageMonthlySpend = TrendCalculationFactory.calculateAverage(vm.trendData);
        vm.stats.growthRate = TrendCalculationFactory.calculateGrowth(vm.trendData);
        vm.stats.highestMonth = TrendCalculationFactory.findHighestSpendMonth(vm.trendData);
        vm.stats.lowestMonth = TrendCalculationFactory.findLowestSpendMonth(vm.trendData);
      };
      vm.init();
    }]);
})();