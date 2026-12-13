(function() {
  'use strict';
  angular.module('creditCardApp.analytics').controller('AnalyticsController', ['AnalyticsService', '$scope', '$filter', function(AnalyticsService, $scope, $filter) {
    var vm = this;
    vm.categorySpending = [];
    vm.monthlyTrends = [];
    vm.filteredCategorySpending = [];
    vm.loading = true;
    vm.error = null;
    vm.selectedCategory = null;
    vm.loadAnalytics = function() {
      vm.loading = true;
      AnalyticsService.getSpendingAnalytics().then(function(analytics) {
        vm.categorySpending = analytics.categorySpending;
        vm.monthlyTrends = analytics.monthlyTrends;
        vm.filteredCategorySpending = vm.categorySpending;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load analytics. Please try again.';
        vm.loading = false;
      });
    };
    vm.drillDown = function(category) {
      vm.selectedCategory = category;
      vm.filteredCategorySpending = vm.categorySpending.filter(function(c) { return c.category === category; });
    };
    vm.resetDrillDown = function() {
      vm.selectedCategory = null;
      vm.filteredCategorySpending = vm.categorySpending;
    };
    vm.loadAnalytics();
  }]);
})();