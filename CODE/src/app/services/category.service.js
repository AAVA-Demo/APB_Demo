(function() {
  'use strict';
  angular.module('creditCardApp').service('CategoryService', [function() {
    var self = this;
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    var categoryMap = new Map();
    categories.forEach(function(cat) {
      categoryMap.set(cat, cat);
    });
    self.validateCategories = function(transactions) {
      return transactions.map(function(txn) {
        if (!categoryMap.has(txn.category)) {
          txn.category = 'Miscellaneous';
        }
        return txn;
      });
    };
    self.getCategories = function() {
      return categories;
    };
  }]);
})();