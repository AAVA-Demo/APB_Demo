(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsController', ['$scope', 'AnalyticsService', 'CategorizationService', function($scope, AnalyticsService, CategorizationService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    vm.monthlyTrend = [];
    vm.categoryWiseSpend = [];
    vm.cardWiseSpend = [];
    vm.monthlyLabels = [];
    vm.monthlyData = [];
    vm.categoryLabels = [];
    vm.categoryData = [];
    vm.cardLabels = [];
    vm.cardData = [];
    vm.init = function() {
      const dateRange = { from: null, to: null };
      AnalyticsService.getTransactionsForAnalytics(dateRange).then(function(data) {
        vm.monthlyTrend = CategorizationService.aggregateByMonth(data);
        vm.categoryWiseSpend = CategorizationService.aggregateByCategory(data);
        vm.cardWiseSpend = CategorizationService.aggregateByCard(data);
        vm.monthlyLabels = vm.monthlyTrend.map(function(item) { return item.month; });
        vm.monthlyData = vm.monthlyTrend.map(function(item) { return item.totalSpend; });
        vm.categoryLabels = vm.categoryWiseSpend.map(function(item) { return item.category; });
        vm.categoryData = vm.categoryWiseSpend.map(function(item) { return item.totalSpend; });
        vm.cardLabels = vm.cardWiseSpend.map(function(item) { return item.cardName; });
        vm.cardData = vm.cardWiseSpend.map(function(item) { return item.totalSpend; });
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data. Please try again later.';
        vm.loading = false;
      });
    };
    vm.init();
  }]);
})();