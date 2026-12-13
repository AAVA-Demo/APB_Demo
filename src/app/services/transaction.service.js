(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const baseUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions;
      this.getMonthlyTransactions = function() {
        const currentMonth = new Date().toISOString().slice(0, 7);
        return $http.get(baseUrl, { params: { month: currentMonth } })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching monthly transactions:', error);
            return $q.reject(error);
          });
      };
      this.getTransactionsByCard = function(cardId) {
        return $http.get(baseUrl, { params: { cardId: cardId } })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card transactions:', error);
            return $q.reject(error);
          });
      };
      this.getCategorizedTransactions = function() {
        return $http.get(baseUrl, { params: { categorized: true } })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching categorized transactions:', error);
            return $q.reject(error);
          });
      };
    }]);
})();