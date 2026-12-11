(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsEngineService', AnalyticsController]);
  function AnalyticsController($scope, $filter, AnalyticsEngineService) {
    var vm = this;
    vm.analyticsData = null;
    vm.loading = true;
    vm.error = null;
    vm.selectedCategory = 'all';
    vm.categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    vm.loadAnalytics = function() {
      vm.loading = true;
      AnalyticsEngineService.getSpendingAnalytics().then(function(data) {
        vm.analyticsData = data;
        vm.loading = false;
        vm.renderCharts();
      }, function(error) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    };
    vm.renderCharts = function() {
      $scope.$broadcast('renderCategoryChart', vm.analyticsData.categorySpending);
      $scope.$broadcast('renderTrendChart', vm.analyticsData.monthlyTrends);
    };
    vm.filterByCategory = function(category) {
      vm.selectedCategory = category;
      var filteredData = vm.analyticsData.categorySpending;
      if (category !== 'all') {
        filteredData = filteredData.filter(function(c) { return c.category === category; });
      }
      $scope.$broadcast('renderCategoryChart', filteredData);
    };
    vm.loadAnalytics();
  }
})();