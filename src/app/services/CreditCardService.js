(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', ['$http', '$q', CreditCardService]);
  function CreditCardService($http, $q) {
    var service = this;
    service.getAllCards = function() {
      return $http.get('/api/cards')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching cards:', error);
          return $q.reject(error);
        });
    };
    service.getCardById = function(cardId) {
      return $http.get('/api/cards/' + cardId)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching card:', error);
          return $q.reject(error);
        });
    };
  }
})();