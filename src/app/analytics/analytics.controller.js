(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', 'TransactionDataService', 'TrendCalculationFactory', function($scope, TransactionDataService, TrendCalculationFactory) {
      const vm = this;
      vm.categoryData = [];
      vm.trendData = [];
      vm.transactions = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCategory = null;
      vm.init = function() {
        TransactionDataService.getMockTransactionData()
          .then(function(data) {
            vm.categoryData = data.categoryData;
            vm.trendData = data.trendData;
            vm.transactions = data.transactions;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      };
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
      };
      vm.clearFilter = function() {
        vm.selectedCategory = null;
      };
      vm.init();
    }]);
})();