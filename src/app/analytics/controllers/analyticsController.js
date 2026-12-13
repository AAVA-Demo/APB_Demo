(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('AnalyticsController', ['AnalyticsService', '$scope', '$filter', function(AnalyticsService, $scope, $filter) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.analyticsData = null;
      vm.categoryData = null;
      vm.trendData = null;
      vm.cardData = null;
      vm.init = function() {
        vm.loadAnalytics();
      };
      vm.loadAnalytics = function() {
        vm.loading = true;
        AnalyticsService.getSpendingAnalytics()
          .then(data => {
            vm.analyticsData = data;
            vm.prepareCategoryData();
            vm.prepareTrendData();
            vm.prepareCardData();
            vm.loading = false;
          })
          .catch(error => {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      };
      vm.prepareCategoryData = function() {
        if (!vm.analyticsData || !vm.analyticsData.categorySpending) return;
        vm.categoryData = {
          labels: vm.analyticsData.categorySpending.map(c => c.category),
          values: vm.analyticsData.categorySpending.map(c => c.amount),
          percentages: vm.analyticsData.categorySpending.map(c => c.percentage)
        };
      };
      vm.prepareTrendData = function() {
        if (!vm.analyticsData || !vm.analyticsData.monthlyTrends) return;
        vm.trendData = {
          labels: vm.analyticsData.monthlyTrends.map(m => m.month),
          values: vm.analyticsData.monthlyTrends.map(m => m.totalSpend)
        };
      };
      vm.prepareCardData = function() {
        if (!vm.analyticsData || !vm.analyticsData.cardSpending) return;
        vm.cardData = {
          labels: vm.analyticsData.cardSpending.map(c => c.cardName),
          values: vm.analyticsData.cardSpending.map(c => c.totalSpend)
        };
      };
      vm.init();
    }]);
})();