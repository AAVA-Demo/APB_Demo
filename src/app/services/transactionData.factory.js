(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('transactionDataFactory', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var factory = {};
      factory.fetchTransactions = function(startDate, endDate) {
        var params = {
          startDate: startDate,
          endDate: endDate
        };
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions, { params: params })
          .then(function(response) {
            return response.data.map(function(txn) {
              return new Transaction({
                transactionId: txn.id,
                cardId: txn.cardId,
                amount: txn.amount,
                currency: txn.currency,
                category: txn.category,
                merchantName: txn.merchant,
                transactionDate: txn.date,
                description: txn.description
              });
            });
          })
          .catch(function(error) {
            console.error('Error fetching transactions:', error);
            return $q.reject(error);
          });
      };
      return factory;
    }]);
})();