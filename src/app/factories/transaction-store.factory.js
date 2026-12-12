(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionStoreFactory', TransactionStoreFactory);
  TransactionStoreFactory.$inject = ['$http', '$q'];
  function TransactionStoreFactory($http, $q) {
    var API_BASE = '/api';
    return {
      getTransactions: function(params) {
        return $http.get(API_BASE + '/transactions', {params: params || {}})
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching transactions from store:', error);
            return $q.reject(error);
          });
      }
    };
  }
})();