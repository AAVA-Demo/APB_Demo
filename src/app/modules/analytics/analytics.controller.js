(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', function($scope, AnalyticsService) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.analyticsData = null;
      vm.categoryChartData = null;
      vm.monthlyChartData = null;
      vm.init = function() {
        AnalyticsService.getSpendingAnalytics()
          .then(function(data) {
            vm.analyticsData = data;
            $scope.analyticsData = data;
            vm.prepareCategoryChart(data.categorySpending);
            vm.prepareMonthlyChart(data.monthlyTrend);
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics. Please try again.';
            vm.loading = false;
          });
      };
      vm.prepareCategoryChart = function(categoryData) {
        vm.categoryChartData = {
          labels: categoryData.map(function(c) { return c.category; }),
          data: categoryData.map(function(c) { return c.amount; }),
          type: 'pie'
        };
      };
      vm.prepareMonthlyChart = function(monthlyData) {
        vm.monthlyChartData = {
          labels: monthlyData.map(function(m) { return m.month; }),
          data: monthlyData.map(function(m) { return m.amount; }),
          type: 'line'
        };
      };
      vm.formatCurrency = function(amount) {
        return '$' + (amount || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
      };
      vm.init();
    }]);
})();