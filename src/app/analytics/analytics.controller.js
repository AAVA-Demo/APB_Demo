(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', 'TransactionDataService', 'CategoryService', 'AnalyticsProcessingService', function($scope, TransactionDataService, CategoryService, AnalyticsProcessingService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.monthlyTrend = [];
      vm.categorySpend = [];
      vm.transactions = [];
      vm.filteredTransactions = [];
      vm.selectedCategory = null;
      function loadAnalytics() {
        vm.loading = true;
        TransactionDataService.getTransactions(12)
          .then(function(transactions) {
            vm.transactions = CategoryService.categorize(transactions);
            vm.monthlyTrend = AnalyticsProcessingService.calculateMonthlyTrend(vm.transactions);
            vm.categorySpend = AnalyticsProcessingService.calculateCategorySpend(vm.transactions);
            vm.loading = false;
            $scope.$broadcast('renderCharts', {
              monthlyTrend: vm.monthlyTrend,
              categorySpend: vm.categorySpend
            });
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      }
      vm.onCategoryClick = function(category) {
        vm.selectedCategory = category;
        vm.filteredTransactions = vm.transactions.filter(function(txn) {
          return txn.category === category;
        });
      };
      vm.clearFilter = function() {
        vm.selectedCategory = null;
        vm.filteredTransactions = [];
      };
      loadAnalytics();
    }]);
})();