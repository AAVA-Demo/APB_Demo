(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsApiService', function($scope, $filter, AnalyticsApiService) {
      const vm = this;
      vm.analyticsData = null;
      vm.loading = true;
      vm.error = null;
      vm.chartConfig = {};
      vm.dateRange = {};
      vm.applyFilter = applyFilter;
      init();
      function init() {
        loadAnalytics();
      }
      function loadAnalytics() {
        vm.loading = true;
        vm.error = null;
        AnalyticsApiService.getSpendingAnalytics(vm.dateRange)
          .then(function(data) {
            vm.analyticsData = data;
            $scope.analyticsData = data;
            prepareChartData(data);
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      }
      function prepareChartData(data) {
        if (!data || !data.categories) return;
        const labels = data.categories.map(c => c.category);
        const values = data.categories.map(c => c.amount);
        const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
        vm.chartConfig.categoryChart = {
          labels: labels,
          data: values,
          colors: colors,
          options: {
            responsive: true,
            maintainAspectRatio: false,
            legend: { display: true, position: 'bottom' }
          }
        };
        $scope.chartConfig = vm.chartConfig;
        if (data.previousMonths && data.previousMonths.length > 0) {
          const trendLabels = data.previousMonths.map(m => m.month);
          const trendValues = data.previousMonths.map(m => m.totalSpend);
          vm.chartConfig.trendChart = {
            labels: trendLabels,
            data: [trendValues],
            series: ['Monthly Spend'],
            options: {
              responsive: true,
              maintainAspectRatio: false
            }
          };
        }
      }
      function applyFilter() {
        loadAnalytics();
      }
    }]);
})();