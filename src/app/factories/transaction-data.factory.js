(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      const factory = {};
      factory.fetchTransactions = function(userId, dateRange) {
        const params = {};
        if (userId) params.userId = userId;
        if (dateRange && dateRange.from) params.from = dateRange.from;
        if (dateRange && dateRange.to) params.to = dateRange.to;
        return $http.get(API_ENDPOINTS.TRANSACTIONS, { params: params })
          .then(response => {
            return response.data || [];
          })
          .catch(error => {
            console.error('Error fetching transactions:', error);
            if (error.status === 404 || error.status === -1) {
              return [];
            }
            return $q.reject(error);
          });
      };
      factory.fetchTransactionsByCard = function(cardId, dateRange) {
        const params = { cardId: cardId };
        if (dateRange && dateRange.from) params.from = dateRange.from;
        if (dateRange && dateRange.to) params.to = dateRange.to;
        return $http.get(API_ENDPOINTS.TRANSACTIONS, { params: params })
          .then(response => response.data || [])
          .catch(error => {
            console.error('Error fetching transactions for card ' + cardId + ':', error);
            return [];
          });
      };
      return factory;
    }]);
})();