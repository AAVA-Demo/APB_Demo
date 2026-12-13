(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .factory('TransactionDataFactory', ['$resource', 'API_CONFIG', 'AuthService', TransactionDataFactory]);

  function TransactionDataFactory($resource, API_CONFIG, AuthService) {
    return $resource(API_CONFIG.baseUrl + '/api/users/:userId/transactions', { userId: '@userId' }, {
      getTransactions: {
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