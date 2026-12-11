(function() {
  'use strict';
  angular.module('creditCardApp').factory('categorizationFactory', [function() {
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    return {
      categorizeTransactions: function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category || categories.indexOf(txn.category) === -1) {
            txn.category = 'Miscellaneous';
          }
          return txn;
        });
      },
      getCategories: function() {
        return categories;
      }
    };
  }]);
})();