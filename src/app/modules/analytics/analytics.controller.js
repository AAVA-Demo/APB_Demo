(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsController', ['TransactionDataFactory', 'AnalyticsService', 'CategorizationService', '$scope', function(TransactionDataFactory, AnalyticsService, CategorizationService, $scope) {
      var vm = this;
      vm.transactions = [];
      vm.analytics = null;
      vm.loading = true;
      vm.error = null;
      vm.categories = CategorizationService.getCategories();
      vm.selectedCategory = null;
      vm.chartData = null;
      vm.trendChartData = null;
      vm.loadAnalytics = function() {
        vm.loading = true;
        vm.error = null;
        TransactionDataFactory.fetchTransactions(null).then(function(transactions) {
          vm.transactions = transactions;
          return AnalyticsService.analyzeSpending(transactions);
        }).then(function(analytics) {
          vm.analytics = analytics;
          vm.prepareChartData();
          vm.prepareTrendChartData();
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
      };
      vm.prepareChartData = function() {
        if (!vm.analytics || !vm.analytics.categorySpending) return;
        var labels = [];
        var data = [];
        var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
        vm.analytics.categorySpending.forEach(function(cat) {
          labels.push(cat.category);
          data.push(cat.totalAmount);
        });
        vm.chartData = {
          labels: labels,
          datasets: [{
            data: data,
            backgroundColor: colors.slice(0, labels.length)
          }]
        };
      };
      vm.prepareTrendChartData = function() {
        if (!vm.analytics || !vm.analytics.monthlyTrends) return;
        var labels = [];
        var data = [];
        vm.analytics.monthlyTrends.forEach(function(trend) {
          labels.push(trend.month);
          data.push(trend.totalSpend);
        });
        vm.trendChartData = {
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
      vm.clearFilter = function() {
        vm.selectedCategory = null;
      };
      vm.loadAnalytics();
    }]);
})();