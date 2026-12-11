(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsEngineService', 'TransactionDataService', function($scope, AnalyticsEngineService, TransactionDataService) {
      var vm = this;
      vm.analytics = null;
      vm.loading = true;
      vm.error = null;
      vm.selectedCategory = null;
      vm.categoryChartData = null;
      vm.monthlyTrendChartData = null;
      vm.loadAnalytics = function() {
        vm.loading = true;
        AnalyticsEngineService.getSpendingAnalytics().then(function(analytics) {
          vm.analytics = analytics;
          vm.loading = false;
          vm.error = null;
          vm.prepareCategoryChart();
          vm.prepareMonthlyTrendChart();
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
      };
      vm.prepareCategoryChart = function() {
        var labels = [];
        var data = [];
        var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
        angular.forEach(vm.analytics.categorySpending, function(cat) {
          if (cat.amount > 0) {
            labels.push(cat.category);
            data.push(cat.amount);
          }
        });
        vm.categoryChartData = {
          labels: labels,
          datasets: [{
            data: data,
            backgroundColor: colors.slice(0, data.length)
          }]
        };
      };
      vm.prepareMonthlyTrendChart = function() {
        var labels = [];
        var data = [];
        angular.forEach(vm.analytics.monthlyTrends, function(month) {
          labels.push(month.month);
          data.push(month.totalAmount);
        });
        vm.monthlyTrendChartData = {
          labels: labels,
          datasets: [{
            label: 'Monthly Spend',
            data: data,
            borderColor: '#36A2EB',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            fill: true
          }]
        };
      };
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
      };
      vm.clearCategoryFilter = function() {
        vm.selectedCategory = null;
      };
      vm.loadAnalytics();
    }]);
})();