(function() {
  'use strict';
  angular.module('creditCardApp').factory('transactionService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
    const service = {
      getMonthlySpend: getMonthlySpend,
      getCategorizedTransactions: getCategorizedTransactions,
      getCardSpending: getCardSpending
    };
    return service;

    function getMonthlySpend() {
      const deferred = $q.defer();
      $http.get(API_ENDPOINTS.monthlyTransactions)
        .then(response => {
          const transactions = response.data || [];
          const total = transactions.reduce((sum, txn) => sum + (txn.amount || 0), 0);
          deferred.resolve(total);
        })
        .catch(error => {
          console.error('Error fetching monthly spend:', error);
          deferred.reject(error);
        });
      return deferred.promise;
    }

    function getCategorizedTransactions() {
      const deferred = $q.defer();
      $http.get(API_ENDPOINTS.categorizedTransactions)
        .then(response => {
          deferred.resolve(response.data || []);
        })
        .catch(error => {
          console.error('Error fetching categorized transactions:', error);
          deferred.reject(error);
        });
      return deferred.promise;
    }

    function getCardSpending(cardId) {
      const deferred = $q.defer();
      $http.get(`${API_ENDPOINTS.cardTransactions}/${cardId}`)
        .then(response => {
          deferred.resolve(response.data || {});
        })
        .catch(error => {
          console.error('Error fetching card spending:', error);
          deferred.reject(error);
        });
      return deferred.promise;
    }
  }]);
})();