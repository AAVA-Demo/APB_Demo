(function() {
  'use strict';
  angular.module('creditCardApp').service('CreditCardService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
    var service = this;
    service.getAllCards = function() {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching cards:', error);
          return $q.reject(error);
        });
    };
    service.getCardById = function(cardId) {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/' + cardId)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching card:', error);
          return $q.reject(error);
        });
    };
  }]);
})();