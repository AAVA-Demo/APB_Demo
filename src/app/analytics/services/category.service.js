(function() {
  'use strict';
  angular.module('app.analytics').service('CategoryService', [function() {
    var self = this;
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    self.categorizeTransactions = function(transactions) {
      return transactions;
    };
    self.getCategories = function() {
      return categories;
    };
  }]);
})();