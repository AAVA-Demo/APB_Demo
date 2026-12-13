(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'SpendingAnalyticsService', 'CategoryService', 'ChartFactory', 'AuthService', function($scope, $filter, SpendingAnalyticsService, CategoryService, ChartFactory, AuthService) {
      var vm = this;
      vm.loading = true;
      vm.analyticsData = {};
      vm.dateRange = { start: null, end: null };
      vm.selectedCategory = null;
      function loadAnalytics() {
        vm.loading = true;
        AuthService.validateSession().then(function(user) {
          return SpendingAnalyticsService.fetchAnalytics(user.userId, vm.dateRange);
        }).then(function(data) {
          vm.analyticsData = data;
          vm.loading = false;
          vm.renderCharts();
        }).catch(function(err) {
          console.error('Analytics load error:', err);
          vm.loading = false;
        });
      }
      vm.renderCharts = function() {
        if (vm.analyticsData.categories) {
          vm.categoryChartConfig = ChartFactory.createCategoryChart(vm.analyticsData.categories);
        }
        if (vm.analyticsData.monthlyTrends) {
          vm.trendChartConfig = ChartFactory.createTrendChart(vm.analyticsData.monthlyTrends);
        }
      };
      vm.applyFilter = function(newDateRange) {
        vm.dateRange = newDateRange;
        loadAnalytics();
      };
      loadAnalytics();
    }]);
})();