(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategoryClassificationService', CategoryClassificationService);
  CategoryClassificationService.$inject = ['SPENDING_CATEGORIES'];
  function CategoryClassificationService(SPENDING_CATEGORIES) {
    this.categorizeTransactions = function(transactions) {
      return transactions.map(function(t) {
        if (!t.category || SPENDING_CATEGORIES.indexOf(t.category) === -1) {
          t.category = 'Miscellaneous';
        }
        return t;
      });
    };
  }
})();