(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('categoryClassificationService', ['transactionDataFactory', function(transactionDataFactory) {
      var self = this;
      var CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      self.classifyTransactions = function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category || CATEGORIES.indexOf(txn.category) === -1) {
            txn.category = 'Miscellaneous';
          }
          return txn;
        });
      };
      self.getCategories = function() {
        return CATEGORIES;
      };
    }]);
})();