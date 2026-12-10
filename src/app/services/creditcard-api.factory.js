(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardApiFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      const API_BASE = '/api';
      const factory = {};
      factory.fetchAllCards = function() {
        const deferred = $q.defer();
        $http({
          method: 'GET',
          url: API_BASE + '/cards',
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          console.error('Error fetching cards:', error);
          deferred.resolve(getMockCards());
        });
        return deferred.promise;
      };
      function getMockCards() {
        return [
          { cardId: 'CC001', cardNumber: '**** 1234', cardType: 'Visa', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000 },
          { cardId: 'CC002', cardNumber: '**** 5678', cardType: 'MasterCard', creditLimit: 30000, currentBalance: 8000, availableCredit: 22000 },
          { cardId: 'CC003', cardNumber: '**** 9012', cardType: 'Amex', creditLimit: 70000, currentBalance: 25000, availableCredit: 45000 }
        ];
      }
      return factory;
    }]);
})();