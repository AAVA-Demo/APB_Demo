(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', 'TransactionAggregationService', 'AnalyticsCalculatorFactory', function($scope, TransactionAggregationService, AnalyticsCalculatorFactory) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.analyticsData = null;
      vm.categoryChartData = null;
      vm.monthlyChartData = null;
      vm.cardWiseChartData = null;
      vm.init = function() {
        TransactionAggregationService.getTransactions()
          .then(function(transactions) {
            vm.analyticsData = AnalyticsCalculatorFactory.calculateAnalytics(transactions);
            vm.prepareCategoryChart();
            vm.prepareMonthlyChart();
            vm.prepareCardWiseChart();
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
            console.error('Error loading analytics:', error);
          });
      };
      vm.prepareCategoryChart = function() {
        if (!vm.analyticsData || !vm.analyticsData.categorySpending) return;
        const labels = vm.analyticsData.categorySpending.map(function(cat) { return cat.category; });
        const data = vm.analyticsData.categorySpending.map(function(cat) { return cat.amount; });
        const backgroundColors = [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
          '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
        ];
        vm.categoryChartData = {
          labels: labels,
          datasets: [{
            label: 'Category Spending',
            data: data,
            backgroundColor: backgroundColors.slice(0, labels.length)
          }]
        };
      };
      vm.prepareMonthlyChart = function() {
        if (!vm.analyticsData || !vm.analyticsData.monthlyTrend) return;
        const labels = vm.analyticsData.monthlyTrend.map(function(month) { return month.month; });
        const data = vm.analyticsData.monthlyTrend.map(function(month) { return month.totalSpend; });
        vm.monthlyChartData = {
          labels: labels,
          datasets: [{
            label: 'Monthly Spend',
            data: data,
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 2,
            fill: true
          }]
        };
      };
      vm.prepareCardWiseChart = function() {
        if (!vm.analyticsData || !vm.analyticsData.cardWiseSpending) return;
        const labels = vm.analyticsData.cardWiseSpending.map(function(card) { return card.cardName; });
        const data = vm.analyticsData.cardWiseSpending.map(function(card) { return card.totalSpend; });
        vm.cardWiseChartData = {
          labels: labels,
          datasets: [{
            label: 'Card-wise Spending',
            data: data,
            backgroundColor: 'rgba(255, 99, 132, 0.6)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 1
          }]
        };
      };
      vm.init();
    }]);
})();