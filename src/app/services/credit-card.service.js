(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardService', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
      var cache = null;
      var cacheTime = null;
      var CACHE_DURATION = 60000;
      
      function getCards(userId) {
        if (cache && cacheTime && (Date.now() - cacheTime < CACHE_DURATION)) {
          return $q.resolve(cache);
        }
        
        return $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.cards,
          params: { userId: userId },
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() },
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          cache = response.data.cards || mockCards();
          cacheTime = Date.now();
          return cache;
        }).catch(function(error) {
          console.error('Error fetching cards:', error);
          return mockCards();
        });
      }
      
      function mockCards() {
        return [
          {
            cardId: 'card1',
            cardNumber: '**** **** **** 1234',
            cardType: 'Visa',
            cardHolderName: 'John Doe',
            creditLimit: 50000,
            currentBalance: 15000,
            availableCredit: 35000,
            outstandingAmount: 15000,
            monthlySpend: 8500
          },
          {
            cardId: 'card2',
            cardNumber: '**** **** **** 5678',
            cardType: 'MasterCard',
            cardHolderName: 'John Doe',
            creditLimit: 30000,
            currentBalance: 8000,
            availableCredit: 22000,
            outstandingAmount: 8000,
            monthlySpend: 4200
          },
          {
            cardId: 'card3',
            cardNumber: '**** **** **** 9012',
            cardType: 'Amex',
            cardHolderName: 'John Doe',
            creditLimit: 75000,
            currentBalance: 25000,
            availableCredit: 50000,
            outstandingAmount: 25000,
            monthlySpend: 12300
          }
        ];
      }
      
      return {
        getCards: getCards
      };
    }]);
})();