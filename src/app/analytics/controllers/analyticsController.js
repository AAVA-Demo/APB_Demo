(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', 'transactionService', 'dataAggregationService', 'authService', function($scope, transactionService, dataAggregationService, authService) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.categoryData = [];
      vm.monthlyTrends = [];
      vm.transactions = [];
      vm.selectedCategory = 'All';
      vm.categories = ['All', 'Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
        if (category === 'All') {
          vm.filteredTransactions = vm.transactions;
        } else {
          vm.filteredTransactions = vm.transactions.filter(function(t) {
            return t.category === category;
          });
        }
      };
      vm.init = function() {
        const userId = authService.getUserId();
        transactionService.getTransactions(userId, 'last6months').then(function(transactions) {
          vm.transactions = transactions;
          vm.filteredTransactions = transactions;
          vm.categoryData = dataAggregationService.aggregateByCategory(transactions);
          vm.monthlyTrends = dataAggregationService.calculateMonthlyTrends(transactions);
          $scope.categoryData = vm.categoryData;
          $scope.monthlyTrends = vm.monthlyTrends;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
          console.error('Analytics error:', error);
        });
      };
      vm.init();
    }]);
})();