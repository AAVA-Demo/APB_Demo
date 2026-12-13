(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('AnalyticsController', ['$scope', '$filter', 'TransactionService', 'CategoryService', 'AnalyticsEngineFactory', function($scope, $filter, TransactionService, CategoryService, AnalyticsEngineFactory) {
      var vm = this;
      vm.analytics = {};
      vm.transactions = [];
      vm.categories = [];
      vm.loading = true;
      vm.error = null;
      vm.filterParams = {};
      function init() {
        var dateRange = {
          startDate: new Date(new Date().setMonth(new Date().getMonth() - 12)),
          endDate: new Date()
        };
        TransactionService.getTransactions('user123', dateRange)
          .then(function(transactions) {
            vm.transactions = transactions;
            return CategoryService.getCategories();
          })
          .then(function(categories) {
            vm.categories = categories;
            vm.analytics = AnalyticsEngineFactory.processAnalytics(vm.transactions, vm.categories);
            vm.loading = false;
          })
          .catch(function(err) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      }
      vm.applyFilter = function(filterParams) {
        vm.filterParams = filterParams;
        vm.analytics = AnalyticsEngineFactory.reprocessAnalytics(vm.transactions, vm.categories, filterParams);
      };
      vm.clearFilter = function() {
        vm.filterParams = {};
        vm.analytics = AnalyticsEngineFactory.processAnalytics(vm.transactions, vm.categories);
      };
      init();
    }]);
})();