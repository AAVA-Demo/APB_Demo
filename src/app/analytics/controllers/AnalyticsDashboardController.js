(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsDashboardController', ['$scope', '$filter', 'TransactionDataService', 'AnalyticsEngine', function($scope, $filter, TransactionDataService, AnalyticsEngine) {
    var vm = this;
    vm.analyticsData = null;
    vm.loading = true;
    vm.error = null;
    vm.filters = {};
    function loadAnalytics() {
      vm.loading = true;
      TransactionDataService.getTransactions('user-001', vm.filters).then(function(transactions) {
        vm.analyticsData = AnalyticsEngine.processTransactions(transactions);
        vm.loading = false;
        $scope.$broadcast('analyticsDataReady', vm.analyticsData);
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }
    vm.updateFilters = function(newFilters) {
      vm.filters = newFilters;
      loadAnalytics();
    };
    loadAnalytics();
  }]);
})();