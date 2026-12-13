(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var service = {
        getMonthlyTransactions: getMonthlyTransactions,
        getCardWiseSpending: getCardWiseSpending
      };
      return service;

      function getMonthlyTransactions() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.monthlyTransactions)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching monthly transactions:', error);
            return $q.reject(error);
          });
      }

      function getCardWiseSpending(cardId) {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cardWiseSpending + '/' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card-wise spending:', error);
            return $q.reject(error);
          });
      }
    }]);
})();