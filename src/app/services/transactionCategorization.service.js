(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionCategorizationService', [function() {
      const self = this;
      const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      self.categorizeTransactions = function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category || categories.indexOf(txn.category) === -1) {
            txn.category = 'Miscellaneous';
          }
          return txn;
        });
      };
    }]);
})();