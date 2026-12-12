(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsService', function($scope, $filter, AnalyticsService) {
      var vm = this;
      vm.categorySpendData = [];
      vm.monthlyTrendData = [];
      vm.loading = true;
      vm.error = null;
      vm.dateRange = {
        startDate: new Date(new Date().setMonth(new Date().getMonth() - 12)),
        endDate: new Date()
      };
      vm.categoryChartData = null;
      vm.monthlyChartData = null;
      vm.chartOptions = {
        responsive: true,
        maintainAspectRatio: true
      };
      vm.init = function() {
        vm.loadAnalytics();
      };
      vm.loadAnalytics = function() {
        vm.loading = true;
        vm.error = null;
        AnalyticsService.loadAnalytics(vm.dateRange)
          .then(function(data) {
            vm.categorySpendData = data.categorySpendData;
            vm.monthlyTrendData = data.monthlyTrendData;
            vm.prepareCategoryChart();
            vm.prepareMonthlyChart();
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics. Please try again.';
            vm.loading = false;
            console.error('Analytics error:', error);
            $scope.$apply();
          });
      };
      vm.prepareCategoryChart = function() {
        var labels = vm.categorySpendData.map(function(cat) { return cat.category; });
        var data = vm.categorySpendData.map(function(cat) { return cat.totalAmount; });
        vm.categoryChartData = {
          labels: labels,
          datasets: [{
            label: 'Spending by Category',
            data: data,
            backgroundColor: [
              '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
              '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
            ]
          }]
        };
      };
      vm.prepareMonthlyChart = function() {
        var labels = vm.monthlyTrendData.map(function(month) { return month.month; });
        var data = vm.monthlyTrendData.map(function(month) { return month.totalSpend; });
        vm.monthlyChartData = {
          labels: labels,
          datasets: [{
            label: 'Monthly Spending Trend',
            data: data,
            borderColor: '#36A2EB',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            fill: true
          }]
        };
      };
      vm.init();
    }]);
})();