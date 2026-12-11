(function() {
  'use strict';
  angular.module('creditCardApp').controller('analyticsController', ['$scope', '$filter', 'AnalyticsService', 'AuthService', function($scope, $filter, AnalyticsService, AuthService) {
    var vm = this;
    vm.categoryData = null;
    vm.monthlyTrends = null;
    vm.loading = true;
    vm.filters = {
      startDate: null,
      endDate: null,
      selectedCategory: null
    };
    vm.categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    function init() {
      if (!AuthService.validateSession()) {
        return;
      }
      loadAnalytics();
    }
    function loadAnalytics() {
      var userId = AuthService.getUserId();
      AnalyticsService.getCategorySpending(userId, vm.filters.startDate, vm.filters.endDate).then(function(data) {
        vm.categoryData = data;
        return AnalyticsService.getMonthlyTrends(userId, vm.filters.startDate, vm.filters.endDate);
      }).then(function(trends) {
        vm.monthlyTrends = trends;
        vm.loading = false;
        prepareChartData();
      }).catch(function(error) {
        vm.loading = false;
        console.error('Failed to load analytics', error);
      });
    }
    function prepareChartData() {
      vm.categoryChartLabels = vm.categoryData.map(function(item) { return item.category; });
      vm.categoryChartData = vm.categoryData.map(function(item) { return item.totalAmount; });
      vm.monthlyChartLabels = vm.monthlyTrends.map(function(item) { return item.month; });
      vm.monthlyChartData = [vm.monthlyTrends.map(function(item) { return item.totalSpend; })];
      vm.monthlyChartSeries = ['Monthly Spend'];
    }
    vm.applyFilters = function() {
      vm.loading = true;
      loadAnalytics();
    };
    vm.resetFilters = function() {
      vm.filters.startDate = null;
      vm.filters.endDate = null;
      vm.filters.selectedCategory = null;
      vm.applyFilters();
    };
    init();
  }]);
})();