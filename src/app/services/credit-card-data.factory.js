(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', 'API_CONFIG', CreditCardDataFactory]);
  function CreditCardDataFactory($http, $q, API_CONFIG) {
    var factory = {};
    factory.getAllCards = function() {
      return $http.get(API_CONFIG.baseUrl + '/cards/summary', {timeout: API_CONFIG.timeout})
        .then(function(response) {
          return response.data || [];
        })
        .catch(function(error) {
          console.error('Error fetching cards:', error);
          return $q.reject(error);
        });
    };
    factory.getCardById = function(cardId) {
      return $http.get(API_CONFIG.baseUrl + '/cards/' + cardId)
        .then(function(response) {
          return response.data;
        });
    };
    return factory;
  }
})();