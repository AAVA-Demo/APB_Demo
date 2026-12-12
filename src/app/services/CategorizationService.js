(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', ['$http', '$q', 'spendingCategories', 'apiEndpoints', function($http, $q, spendingCategories, apiEndpoints) {
      this.categorizeTransactions = function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category || spendingCategories.indexOf(txn.category) === -1) {
            txn.category = 'Miscellaneous';
          }
          return txn;
        });
      };
      this.getCategorizedTransactions = function(transactions) {
        return $http.post(apiEndpoints.categorization, { transactions: transactions })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.warn('Categorization API failed, using local categorization:', error);
            return this.categorizeTransactions(transactions);
          }.bind(this));
      };
    }]);
})();