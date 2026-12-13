(function() {
  'use strict';
  angular.module('creditCard.dashboard').factory('CardDataApiService', CardDataApiService);
  CardDataApiService.$inject = ['$http', '$q', 'AuthService'];
  function CardDataApiService($http, $q, AuthService) {
    const API_BASE = '/api';
    return {
      getAllCards: getAllCards
    };
    function getAllCards(userId) {
      const mockCards = [
        {
          cardId: 'card001',
          cardNumber: '**** **** **** 1234',
          creditLimit: 50000,
          currentBalance: 12500,
          availableCredit: 37500,
          monthlySpend: 8200
        },
        {
          cardId: 'card002',
          cardNumber: '**** **** **** 5678',
          creditLimit: 100000,
          currentBalance: 25000,
          availableCredit: 75000,
          monthlySpend: 15300
        },
        {
          cardId: 'card003',
          cardNumber: '**** **** **** 9012',
          creditLimit: 75000,
          currentBalance: 18000,
          availableCredit: 57000,
          monthlySpend: 11400
        }
      ];
      return $q.resolve(mockCards);
    }
  }
})();