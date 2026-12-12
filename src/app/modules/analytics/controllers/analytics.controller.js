(function() {
  'use strict';
  angular.module('analytics.module')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', 'TransactionDataFactory', function($scope, AnalyticsService, TransactionDataFactory) {
      var vm = this;
      vm.analyticsData = {
        timePeriod: 'last3months',
        categorySummaries: [],
        totalSpending: 0,
        chartData: null,
        isLoading: true
      };
      vm.timePeriods = [
        { value: 'last30days', label: 'Last 30 Days' },
        { value: 'last3months', label: 'Last 3 Months' },
        { value: 'last12months', label: 'Last 12 Months' }
      ];
      vm.onPeriodChange = function(timePeriod) {
        vm.analyticsData.timePeriod = timePeriod;
        loadAnalytics();
      };
      function loadAnalytics() {
        vm.analyticsData.isLoading = true;
        TransactionDataFactory.getTransactions(vm.analyticsData.timePeriod)
          .then(function(transactions) {
            var aggregated = AnalyticsService.aggregateByCategory(transactions);
            vm.analyticsData.categorySummaries = aggregated.categorySummaries;
            vm.analyticsData.totalSpending = aggregated.totalSpending;
            vm.analyticsData.chartData = AnalyticsService.generateChartData(aggregated.categorySummaries);
            vm.analyticsData.isLoading = false;
          })
          .catch(function(error) {
            console.error('Failed to load analytics:', error);
            vm.analyticsData.isLoading = false;
          });
      }
      function init() {
        loadAnalytics();
      }
      init();
    }]);
})();