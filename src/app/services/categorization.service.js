(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionCategorizationService', ['$http', function($http) {
    var self = this;
    self.categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    self.getCategorizedTransactions = function(transactions) {
      return transactions;
    };
    self.getCategories = function() {
      return self.categories;
    };
  }]);
})();