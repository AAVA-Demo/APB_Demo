(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .controller('AnalyticsDashboardController', AnalyticsDashboardController);
  AnalyticsDashboardController.$inject = ['$scope', 'AnalyticsService'];
  function AnalyticsDashboardController($scope, AnalyticsService) {
    var vm = this;
    vm.analyticsData = {
      categorySummaries: [],
      monthlyTrends: [],
      selectedPeriod: 'Last 6 Months',
      isLoading: true
    };
    vm.periodOptions = ['Last 3 Months', 'Last 6 Months'];
    function loadAnalytics() {
      vm.analyticsData.isLoading = true;
      AnalyticsService.getSpendingAnalytics(vm.analyticsData.selectedPeriod).then(function(data) {
        vm.analyticsData.categorySummaries = data.categorySummaries;
        vm.analyticsData.monthlyTrends = data.monthlyTrends;
        vm.analyticsData.isLoading = false;
      }).catch(function(error) {
        vm.analyticsData.isLoading = false;
      });
    }
    vm.changePeriod = function() {
      loadAnalytics();
    };
    loadAnalytics();
  }
})();