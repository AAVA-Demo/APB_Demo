(function() {
  'use strict';
  angular.module('creditCardApp.analytics').service('CategoryClassificationService', [function() {
    var self = this;
    var validCategories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    self.validateCategories = function(transactions) {
      return transactions.map(function(txn) {
        if (validCategories.indexOf(txn.category) === -1) {
          txn.category = 'Miscellaneous';
        }
        return txn;
      });
    };
  }]);
})();