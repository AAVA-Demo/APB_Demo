angular.module('analyticsModule').controller('AnalyticsController', ['$scope', 'CategoryAnalyticsService', 'TrendAnalyticsService', function($scope, CategoryAnalyticsService, TrendAnalyticsService) {
  var vm = this;
  vm.categoryData = [];
  vm.trendData = [];
  vm.loading = true;
  vm.error = null;
  vm.selectedCategory = null;
  vm.selectedMonth = null;
  function loadAnalytics() {
    vm.loading = true;
    CategoryAnalyticsService.getCategorySpend().then(function(data) {
      vm.categoryData = data;
      return TrendAnalyticsService.getMonthlyTrends();
    }).then(function(data) {
      vm.trendData = data;
      vm.loading = false;
      vm.error = null;
    }).catch(function(error) {
      vm.error = 'Failed to load analytics data. Please try again.';
      vm.loading = false;
    });
  }
  vm.onCategorySelected = function(category) {
    vm.selectedCategory = category;
  };
  vm.onMonthSelected = function(month) {
    vm.selectedMonth = month;
  };
  loadAnalytics();
}]);