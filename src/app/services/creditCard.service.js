(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', CreditCardService);
  CreditCardService.$inject = ['$http', '$q'];
  function CreditCardService($http, $q) {
    var service = {
      getAllCards: getAllCards,
      getUserCards: getUserCards,
      getCardDetails: getCardDetails
    };
    return service;
    function getAllCards() {
      return $http.get('/api/creditcards')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    }
    function getUserCards(userId) {
      return $http.get('/api/users/' + userId + '/creditcards')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    }
    function getCardDetails(cardId) {
      return $http.get('/api/creditcards/' + cardId)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    }
  }
})();