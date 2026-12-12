(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionService', ['$http', '$q', TransactionService]);
  function TransactionService($http, $q) {
    return {
      getTransactions: getTransactions,
      getTransactionById: getTransactionById
    };
    function getTransactions(cardId, dateRange) {
      var params = {};
      if (cardId) params.cardId = cardId;
      if (dateRange && dateRange.from) params.from = dateRange.from;
      if (dateRange && dateRange.to) params.to = dateRange.to;
      return $http.get('/api/transactions', { params: params }).then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    }
    function getTransactionById(id) {
      return $http.get('/api/transactions/' + id).then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    }
  }
})();