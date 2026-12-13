(function() {
  'use strict';
  angular.module('dashboard')
    .factory('creditCardDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var service = {
        fetchCards: fetchCards
      };
      return service;

      function fetchCards() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards)
          .then(function(response) {
            return response.data || generateMockCards();
          })
          .catch(function(error) {
            console.error('Error fetching cards:', error);
            return generateMockCards();
          });
      }

      function generateMockCards() {
        return [
          {
            cardId: 'CC001',
            cardNumber: '**** **** **** 1234',
            cardType: 'Visa',
            creditLimit: 10000,
            currentBalance: 3500,
            availableCredit: 6500
          },
          {
            cardId: 'CC002',
            cardNumber: '**** **** **** 5678',
            cardType: 'Mastercard',
            creditLimit: 15000,
            currentBalance: 5000,
            availableCredit: 10000
          },
          {
            cardId: 'CC003',
            cardNumber: '**** **** **** 9012',
            cardType: 'Amex',
            creditLimit: 20000,
            currentBalance: 8000,
            availableCredit: 12000
          }
        ];
      }
    }]);
})();