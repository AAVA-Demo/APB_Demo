(function() {
  'use strict';
  angular.module('analytics.module').service('categorizationService', CategorizationService);
  CategorizationService.$inject = [];
  function CategorizationService() {
    var vm = this;
    var predefinedCategories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    vm.categorizeTransactions = categorizeTransactions;
    vm.getCategories = getCategories;
    function categorizeTransactions(transactions) {
      return transactions.map(function(txn) {
        if (!txn.category || predefinedCategories.indexOf(txn.category) === -1) {
          txn.category = 'Miscellaneous';
        }
        return txn;
      });
    }
    function getCategories() {
      return predefinedCategories;
    }
  }
})();