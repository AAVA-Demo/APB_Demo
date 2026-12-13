(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', function($http, $q) {
      const self = this;
      self.getAllTransactions = function(params) {
        const queryParams = params || {};
        let url = '/api/transactions';
        const queryString = Object.keys(queryParams)
          .filter(function(key) { return queryParams[key] !== undefined && queryParams[key] !== null; })
          .map(function(key) { return key + '=' + encodeURIComponent(queryParams[key]); })
          .join('&');
        if (queryString) {
          url += '?' + queryString;
        }
        return $http.get(url)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.getTransactionById = function(transactionId) {
        return $http.get('/api/transactions/' + transactionId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.getTransactionsByCard = function(cardId) {
        return $http.get('/api/transactions?cardId=' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();