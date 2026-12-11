(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .controller('AnalyticsController', ['$scope', '$timeout', 'TransactionService', 'AnalyticsEngineFactory', 'CategoryService', function($scope, $timeout, TransactionService, AnalyticsEngineFactory, CategoryService) {
      var vm = this;
      vm.transactions = [];
      vm.categorySpends = [];
      vm.monthlyTrends = [];
      vm.loading = true;
      vm.error = null;
      vm.activeTab = 'category';
      vm.categories = [];
      vm.selectedCategory = 'All';
      vm.dateRange = {
        startDate: new Date(new Date().setFullYear(new Date().getFullYear() - 1)),
        endDate: new Date()
      };
      var debounceTimer = null;
      function loadAnalytics() {
        vm.loading = true;
        vm.error = null;
        CategoryService.getCategories()
          .then(function(categories) {
            vm.categories = ['All'].concat(categories);
            return TransactionService.getTransactions(vm.dateRange.startDate, vm.dateRange.endDate);
          })
          .then(function(transactions) {
            vm.transactions = transactions;
            processAnalytics();
            vm.loading = false;
          })
          .catch(function(err) {
            vm.error = 'Failed to load analytics data.';
            vm.loading = false;
            console.error('Analytics load error:', err);
          });
      }
      function processAnalytics() {
        var filteredTransactions = vm.selectedCategory === 'All' ? vm.transactions : vm.transactions.filter(function(t) { return t.category === vm.selectedCategory; });
        vm.categorySpends = AnalyticsEngineFactory.aggregateByCategory(filteredTransactions);
        vm.monthlyTrends = AnalyticsEngineFactory.calculateMonthlyTrends(filteredTransactions);
      }
      vm.setActiveTab = function(tab) {
        vm.activeTab = tab;
      };
      vm.applyFilter = function() {
        if (debounceTimer) $timeout.cancel(debounceTimer);
        debounceTimer = $timeout(function() {
          processAnalytics();
        }, 500);
      };
      loadAnalytics();
    }]);
})();