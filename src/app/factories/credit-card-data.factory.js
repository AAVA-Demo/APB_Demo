(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', ['$http', 'API_CONFIG', CreditCardDataFactory]);
  function CreditCardDataFactory($http, API_CONFIG) {
    var factory = {};
    factory.getAllCards = function() {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards).then(function(response) {
        return response.data;
      }).catch(function(error) {
        console.error('Error fetching all cards:', error);
        return [];
      });
    };
    return factory;
  }
})();