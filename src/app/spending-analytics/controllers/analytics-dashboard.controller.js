(function() {
  'use strict';
  angular.module('spendingAnalytics').controller('AnalyticsDashboardController', ['$scope', 'TransactionService', 'AnalyticsFactory', 'AuthService', function($scope, TransactionService, AnalyticsFactory, AuthService) {
    var vm = this;
    vm.categoryData = [];
    vm.monthlyData = [];
    vm.loading = true;
    vm.error = null;
    vm.dateRange = 'all';
    vm.init = function() {
      vm.loadAnalytics();
    };
    vm.loadAnalytics = function() {
      vm.loading = true;
      var userId = AuthService.getUserId();
      TransactionService.getTransactions(userId, vm.dateRange).then(function(transactions) {
        vm.categoryData = AnalyticsFactory.aggregateByCategory(transactions);
        vm.monthlyData = AnalyticsFactory.aggregateByMonth(transactions);
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
      });
    };
    vm.updateDateRange = function(range) {
      vm.dateRange = range;
      vm.loadAnalytics();
    };
    vm.init();
  }]);
})();