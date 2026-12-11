(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .service('CategoryService', ['$http', '$q', function($http, $q) {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      this.getCategories = function() {
        return $q.resolve(categories);
      };
      this.mapTransactionToCategory = function(transaction) {
        return transaction.category || 'Miscellaneous';
      };
    }]);
})();