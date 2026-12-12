(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsDashboardController', ['$scope', 'AnalyticsService', function($scope, AnalyticsService) {
    var vm = this;
    vm.analyticsData = {};
    vm.loading = true;
    vm.error = null;
    vm.selectedCategory = null;
    vm.dateRange = { startDate: null, endDate: null };
    function loadAnalytics() {
      vm.loading = true;
      AnalyticsService.getSpendingData(vm.dateRange).then(function(data) {
        vm.analyticsData = data;
        vm.loading = false;
      }).catch(function() {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }
    loadAnalytics();
    vm.filterByCategory = function(category) {
      vm.selectedCategory = category;
      vm.filteredTransactions = vm.analyticsData.transactions.filter(function(txn) {
        return txn.category === category;
      });
    };
  }]);
})();