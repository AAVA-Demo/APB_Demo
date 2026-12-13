(function() {
  'use strict';
  angular.module('app.analytics').controller('InsightsController', ['$scope', '$filter', 'AnalyticsEngineService', 'TransactionService', function($scope, $filter, AnalyticsEngineService, TransactionService) {
    var vm = this;
    vm.loading = true;
    vm.insights = null;
    vm.error = null;
    vm.selectedCategory = null;
    vm.filteredTransactions = [];
    vm.dateRange = {
      from: new Date(new Date().setMonth(new Date().getMonth() - 12)),
      to: new Date()
    };
    vm.filterByCategory = function(category) {
      vm.selectedCategory = category;
      TransactionService.getTransactions('user123', vm.dateRange).then(function(transactions) {
        vm.filteredTransactions = transactions.filter(function(t) { return t.category === category; });
        $scope.$apply();
      });
    };
    function loadInsights() {
      vm.loading = true;
      AnalyticsEngineService.getSpendingInsights(vm.dateRange).then(function(data) {
        vm.insights = data;
        vm.loading = false;
        $scope.$apply();
      }).catch(function(err) {
        vm.error = 'Failed to load analytics';
        vm.loading = false;
        $scope.$apply();
      });
    }
    loadInsights();
  }]);
})();