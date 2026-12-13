(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionDataService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';
    this.fetchTransactions = function(params) {
      return $http.get(API_BASE + '/transactions', { params: params }).then(function(response) {
        return response.data.map(function(txn) {
          return {
            transactionId: txn.transactionId,
            cardId: txn.cardId,
            amount: txn.amount,
            date: new Date(txn.date),
            merchantName: txn.merchantName,
            category: txn.category,
            description: txn.description
          };
        });
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
})();