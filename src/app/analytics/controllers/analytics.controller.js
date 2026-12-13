(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsService', function($scope, $filter, AnalyticsService) {
    var vm = this;
    vm.categoryData = [];
    vm.trendData = [];
    vm.cardSpendData = [];
    vm.loading = true;
    vm.error = null;
    vm.loadAnalytics = function() {
      vm.loading = true;
      AnalyticsService.getCategorySpend().then(function(data) {
        vm.categoryData = data;
        return AnalyticsService.getMonthlyTrend();
      }).then(function(data) {
        vm.trendData = data;
        return AnalyticsService.getCardSpend();
      }).then(function(data) {
        vm.cardSpendData = data;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    };
    vm.loadAnalytics();
  }]);
})();