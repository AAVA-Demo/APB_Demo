(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionHistoryFactory', ['$http', '$q', 'TransactionDataFactory', function($http, $q, TransactionDataFactory) {
    function getTransactionsByCard(cardId) {
      return $http.get('/api/transactions?cardId=' + cardId).then(function(response) {
        return response.data;
      }).catch(function(error) {
        return TransactionDataFactory.fetchTransactions().then(function(transactions) {
          return transactions.filter(function(txn) {
            return txn.cardId === cardId;
          });
        });
      });
    }

    return {
      getTransactionsByCard: getTransactionsByCard
    };
  }]);
})();