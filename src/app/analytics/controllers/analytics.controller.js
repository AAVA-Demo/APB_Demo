(function() {
  'use strict';
  angular.module('app.analytics').controller('AnalyticsController', ['$scope', 'TransactionService', 'AnalyticsProcessingService', 'CategoryFactory', function($scope, TransactionService, AnalyticsProcessingService, CategoryFactory) {
    var vm = this;
    vm.loading = true;
    vm.error = null;
    vm.categoryData = [];
    vm.monthlyTrends = [];
    vm.categories = [];
    vm.init = function() {
      vm.loading = true;
      vm.categories = CategoryFactory.getCategoryDefinitions();
      TransactionService.getTransactions().then(function(transactions) {
        var processed = AnalyticsProcessingService.processSpendingData(transactions, vm.categories);
        vm.categoryData = processed.categoryData;
        vm.monthlyTrends = processed.monthlyTrends;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
      });
    };
    vm.init();
  }]);
})();