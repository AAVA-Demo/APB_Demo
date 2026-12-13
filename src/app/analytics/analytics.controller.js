(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('AnalyticsController', ['$scope', 'TransactionDataService', 'CategorizationFactory', function($scope, TransactionDataService, CategorizationFactory) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.categorySpending = [];
      vm.monthlyTrend = [];
      vm.transactions = [];
      vm.categories = CategorizationFactory.getCategories();
      vm.selectedCategory = null;
      vm.loadAnalytics = function() {
        vm.loading = true;
        TransactionDataService.fetchTransactions(null, null).then(function(data) {
          vm.categorySpending = data.categorySpending;
          vm.monthlyTrend = data.monthlyTrend;
          vm.transactions = data.transactions;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Unable to load analytics data. Please try again.';
          vm.loading = false;
        });
      };
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
      };
      vm.getFilteredTransactions = function() {
        if (!vm.selectedCategory) return vm.transactions;
        return vm.transactions.filter(function(t) { return t.category === vm.selectedCategory; });
      };
      vm.loadAnalytics();
    }]);
})();