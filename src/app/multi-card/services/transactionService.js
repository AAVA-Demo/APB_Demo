(function() {
  'use strict';
  angular.module('multiCard.module')
    .factory('transactionService', ['$http', '$q', 'authService', transactionService]);
  function transactionService($http, $q, authService) {
    const API_BASE = '/api';
    const getAuthHeaders = () => {
      return {
        headers: {
          'Authorization': `Bearer ${authService.getToken()}`
        }
      };
    };
    return {
      getCardSpending: (cardId) => {
        return $http.get(`${API_BASE}/transactions/card/${cardId}`, getAuthHeaders())
          .then(response => response.data)
          .catch(err => {
            console.error('Error fetching card spending:', err);
            return $q.reject(err);
          });
      }
    };
  }
})();