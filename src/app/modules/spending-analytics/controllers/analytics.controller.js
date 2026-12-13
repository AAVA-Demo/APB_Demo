(function() {
  'use strict';
  angular.module('spendingAnalytics.module')
    .controller('AnalyticsController', ['$scope', 'SpendingAnalyticsService', 'TransactionCategorizationFactory', function($scope, SpendingAnalyticsService, TransactionCategorizationFactory) {
      const vm = this;
      vm.categorySummaries = [];
      vm.totalSpending = 0;
      vm.selectedMonth = new Date().toISOString().slice(0, 7);
      vm.chartData = null;
      vm.isLoading = true;
      vm.loadAnalytics = function() {
        vm.isLoading = true;
        SpendingAnalyticsService.getCategorySpending(vm.selectedMonth).then(function(result) {
          vm.categorySummaries = result.categorySummaries;
          vm.totalSpending = result.totalSpending;
          vm.chartData = result;
          vm.isLoading = false;
        }, function(error) {
          console.error('Error loading analytics:', error);
          vm.isLoading = false;
        });
      };
      vm.getCategoryMetadata = function(category) {
        return TransactionCategorizationFactory.getCategoryMetadata(category);
      };
      vm.loadAnalytics();
    }]);
})();