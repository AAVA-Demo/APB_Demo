(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .factory('CreditCardDataFactory', ['$resource', 'API_CONFIG', 'AuthService', CreditCardDataFactory]);

  function CreditCardDataFactory($resource, API_CONFIG, AuthService) {
    return $resource(API_CONFIG.baseUrl + '/api/users/:userId/cards/summary', { userId: '@userId' }, {
      getAllCards: {
        method: 'GET',
        isArray: true,
        timeout: API_CONFIG.timeout,
        headers: function() {
          return { 'Authorization': 'Bearer ' + AuthService.getToken() };
        }
      }
    });
  }
})();