(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', 'CategoryFactory', function($scope, AnalyticsService, CategoryFactory) {
      var vm = this;
      vm.analytics = {
        monthlyTrends: [],
        cardWiseSpend: [],
        categoryWiseSpend: []
      };
      vm.dateRange = {
        startDate: new Date(new Date().setMonth(new Date().getMonth() - 6)),
        endDate: new Date()
      };
      vm.isLoading = true;
      vm.error = null;
      vm.monthlyTrendsChart = {
        labels: [],
        data: [[]],
        series: ['Monthly Spend'],
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            yAxes: [{ ticks: { beginAtZero: true, callback: function(value) { return '$' + value; } } }]
          }
        }
      };
      vm.cardWiseChart = {
        labels: [],
        data: [],
        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      };
      vm.categoryWiseChart = {
        labels: [],
        data: [],
        options: {
          responsive: true,
          maintainAspectRatio: false,
          legend: { display: true, position: 'right' }
        }
      };
      vm.init = function() {
        vm.isLoading = true;
        AnalyticsService.getSpendingAnalytics(vm.dateRange).then(function(analytics) {
          vm.analytics = analytics;
          vm.prepareChartData();
          vm.isLoading = false;
        }, function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.isLoading = false;
        });
      };
      vm.prepareChartData = function() {
        vm.monthlyTrendsChart.labels = vm.analytics.monthlyTrends.map(function(m) { return m.month; });
        vm.monthlyTrendsChart.data = [vm.analytics.monthlyTrends.map(function(m) { return m.totalSpend; })];
        vm.cardWiseChart.labels = vm.analytics.cardWiseSpend.map(function(c) { return c.cardName; });
        vm.cardWiseChart.data = vm.analytics.cardWiseSpend.map(function(c) { return c.totalSpend; });
        vm.categoryWiseChart.labels = vm.analytics.categoryWiseSpend.map(function(c) { return c.category; });
        vm.categoryWiseChart.data = vm.analytics.categoryWiseSpend.map(function(c) { return c.amount; });
      };
      vm.onDateFilterChange = function() {
        vm.init();
      };
      vm.init();
      $scope.vm = vm;
    }]);
})();