(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', 'TrendAnalysisService', function($scope, AnalyticsService, TrendAnalysisService) {
      const vm = this;
      vm.categoryData = [];
      vm.trendData = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCategory = null;
      vm.detailedTransactions = [];
      function loadAnalytics() {
        vm.loading = true;
        AnalyticsService.getCategorySpending()
          .then(function(data) {
            vm.categoryData = data;
            return TrendAnalysisService.getMonthlyTrends();
          })
          .then(function(data) {
            vm.trendData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data.';
            vm.loading = false;
          });
      }
      vm.onCategoryDrillDown = function(category) {
        vm.selectedCategory = category;
        AnalyticsService.getCategoryDetails(category)
          .then(function(data) {
            vm.detailedTransactions = data;
          });
      };
      vm.clearDrillDown = function() {
        vm.selectedCategory = null;
        vm.detailedTransactions = [];
      };
      loadAnalytics();
      $scope.$on('chart:drilldown', function(event, category) {
        vm.onCategoryDrillDown(category);
      });
    }]);
})();