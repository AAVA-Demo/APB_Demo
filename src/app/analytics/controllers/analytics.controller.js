(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsController', ['$scope', 'TransactionDataService', 'AnalyticsProcessingService', 'AuthService', AnalyticsController]);
  function AnalyticsController($scope, TransactionDataService, AnalyticsProcessingService, AuthService) {
    var vm = this;
    vm.transactions = [];
    vm.categorySpending = {};
    vm.monthlyTrends = [];
    vm.selectedTimeRange = '6months';
    vm.selectedCategory = null;
    vm.isLoading = true;
    vm.error = null;
    vm.init = function() {
      var userId = AuthService.getUserId();
      if (!userId) {
        vm.error = 'User not authenticated';
        vm.isLoading = false;
        return;
      }
      vm.loadAnalytics();
    };
    vm.loadAnalytics = function() {
      vm.isLoading = true;
      vm.error = null;
      var userId = AuthService.getUserId();
      TransactionDataService.getTransactions(userId, vm.selectedTimeRange).then(function(transactions) {
        vm.transactions = transactions;
        vm.categorySpending = AnalyticsProcessingService.aggregateByCategory(transactions);
        vm.monthlyTrends = AnalyticsProcessingService.calculateMonthlyTrends(transactions);
        vm.isLoading = false;
        $scope.$apply();
      }).catch(function(err) {
        vm.error = 'Failed to load analytics: ' + err;
        vm.isLoading = false;
        $scope.$apply();
      });
    };
    vm.onTimeRangeChange = function(range) {
      vm.selectedTimeRange = range;
      vm.loadAnalytics();
    };
    vm.init();
  }
})();