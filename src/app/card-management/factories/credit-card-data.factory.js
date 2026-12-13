(function() {
  'use strict';
  angular.module('creditCard.management')
    .factory('CreditCardDataFactory', ['$resource', 'API_CONFIG', 'AuthService', CreditCardDataFactory]);

  function CreditCardDataFactory($resource, API_CONFIG, AuthService) {
    return $resource(API_CONFIG.baseUrl + '/api/cards/:cardId', { cardId: '@cardId' }, {
      getCardDetails: {
        method: 'GET',
        timeout: API_CONFIG.timeout,
        headers: function() {
          return { 'Authorization': 'Bearer ' + AuthService.getToken() };
        }
      }
    });
  }
})();