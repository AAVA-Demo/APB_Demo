(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardAPIService', ['$http', '$q', CreditCardAPIService]);
  function CreditCardAPIService($http, $q) {
    var service = {
      getAllCreditCards: getAllCreditCards,
      getCardTransactions: getCardTransactions
    };
    return service;
    function getAllCreditCards() {
      return $http.get('/api/creditcards')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('API Error fetching credit cards:', error);
          return $q.reject(error);
        });
    }
    function getCardTransactions(cardId) {
      return $http.get('/api/cards/' + cardId + '/transactions')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('API Error fetching card transactions:', error);
          return $q.reject(error);
        });
    }
  }
})();