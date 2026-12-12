(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .controller('TransactionListController', ['$scope', 'TransactionDataService', 'CategoryClassificationService', 'AuthenticationService', function($scope, TransactionDataService, CategoryClassificationService, AuthenticationService) {
      var vm = this;
      vm.transactions = [];
      vm.filteredTransactions = [];
      vm.loading = true;
      vm.error = null;
      vm.categoryFilter = null;
      vm.categories = CategoryClassificationService.getCategories();
      vm.init = function() {
        AuthenticationService.authenticateUser()
          .then(function(authData) {
            vm.user = authData.user;
            return TransactionDataService.getTransactions(vm.user.userId, 12);
          })
          .then(function(transactions) {
            vm.transactions = CategoryClassificationService.classifyTransactions(transactions);
            vm.filteredTransactions = vm.transactions;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load transactions';
            vm.loading = false;
          });
      };
      vm.applyFilter = function() {
        if (vm.categoryFilter) {
          vm.filteredTransactions = vm.transactions.filter(function(t) {
            return t.category === vm.categoryFilter;
          });
        } else {
          vm.filteredTransactions = vm.transactions;
        }
      };
      vm.init();
    }]);
})();