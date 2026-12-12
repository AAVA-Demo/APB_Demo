(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .controller('AnalyticsController', ['$scope', 'TransactionService', 'CategoryService', 'AnalyticsEngineFactory', '$q', function($scope, TransactionService, CategoryService, AnalyticsEngineFactory, $q) {
      var vm = this;
      vm.analytics = null;
      vm.loading = true;
      vm.error = null;
      vm.selectedCategory = null;
      vm.applyFilter = function(category) {
        vm.selectedCategory = category;
        if (category) {
          vm.analytics = AnalyticsEngineFactory.filterData(vm.originalAnalytics, { category: category });
        } else {
          vm.analytics = vm.originalAnalytics;
        }
      };
      function init() {
        $q.all([
          TransactionService.getTransactions(),
          CategoryService.getCategorizedData()
        ]).then(function(results) {
          var transactions = results[0];
          var categoryData = results[1];
          vm.analytics = AnalyticsEngineFactory.aggregateByCategory(transactions, categoryData);
          vm.originalAnalytics = angular.copy(vm.analytics);
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data.';
          vm.loading = false;
        });
      }
      init();
    }]);
})();