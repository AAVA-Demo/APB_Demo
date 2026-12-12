(function() {
  'use strict';
  angular.module('transactionAnalytics.module')
    .controller('AnalyticsController', ['$scope', '$filter', 'TransactionService', 'CategorizationService', 'TransactionModel', function($scope, $filter, TransactionService, CategorizationService, TransactionModel) {
      var vm = this;
      vm.transactions = [];
      vm.categorySpending = [];
      vm.monthlyTrends = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCategories = [];
      vm.categories = CategorizationService.getCategories();
      vm.chartData = [];
      vm.chartLabels = [];
      vm.trendData = [];
      vm.trendLabels = [];
      vm.init = function() {
        TransactionService.getTransactions().then(function(response) {
          vm.transactions = response.map(function(txnData) {
            return new TransactionModel(txnData);
          });
          vm.categorySpending = CategorizationService.aggregateByCategory(vm.transactions);
          vm.chartLabels = vm.categorySpending.map(function(cs) { return cs.category; });
          vm.chartData = vm.categorySpending.map(function(cs) { return cs.totalSpend; });
          $scope.categorySpending = vm.categorySpending;
          return TransactionService.getMonthlyTrends();
        }).then(function(trendsResponse) {
          vm.monthlyTrends = trendsResponse;
          vm.trendLabels = vm.monthlyTrends.map(function(mt) { return mt.month; });
          vm.trendData = vm.monthlyTrends.map(function(mt) { return mt.amount; });
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
      };
      vm.toggleCategory = function(category) {
        var idx = vm.selectedCategories.indexOf(category);
        if (idx > -1) {
          vm.selectedCategories.splice(idx, 1);
        } else {
          vm.selectedCategories.push(category);
        }
        vm.applyFilter();
      };
      vm.applyFilter = function() {
        var filtered = $filter('categoryFilter')(vm.transactions, vm.selectedCategories);
        vm.categorySpending = CategorizationService.aggregateByCategory(filtered);
        vm.chartLabels = vm.categorySpending.map(function(cs) { return cs.category; });
        vm.chartData = vm.categorySpending.map(function(cs) { return cs.totalSpend; });
        $scope.categorySpending = vm.categorySpending;
      };
      $scope.$on('chartClick', function(event, data) {
        vm.toggleCategory(data.label);
      });
      vm.init();
    }]);
})();