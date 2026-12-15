(function() {
  'use strict';
  angular.module('creditCardApp').service('CategoryService', [function() {
    var self = this;
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    self.getCategories = function() {
      return angular.copy(categories);
    };
    self.categorizeTransactions = function(transactions) {
      return transactions;
    };
  }]);
})();