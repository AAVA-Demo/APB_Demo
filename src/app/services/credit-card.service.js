(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardService', ['$http', '$q', function($http, $q) {
      var cardCache = {};
      
      function getCardDetails(cardId) {
        if (cardCache[cardId]) {
          return $q.resolve(cardCache[cardId]);
        }
        return $http.get('/api/cards/' + cardId)
          .then(function(response) {
            cardCache[cardId] = response.data;
            return response.data;
          })
          .catch(function(error) {
            console.error('Card details fetch error:', error);
            return $q.reject(error);
          });
      }
      
      function getMockCards() {
        var mockCards = [
          {
            cardId: 'card001',
            cardNumber: '**** **** **** 1234',
            cardHolderName: 'John Doe',
            issuerName: 'Visa',
            issuerLogo: 'https://via.placeholder.com/80x50?text=VISA',
            creditLimit: 50000,
            currentBalance: 18500,
            availableCredit: 31500,
            cardType: 'Visa',
            expiryDate: '12/25',
            status: 'Active'
          },
          {
            cardId: 'card002',
            cardNumber: '**** **** **** 5678',
            cardHolderName: 'John Doe',
            issuerName: 'MasterCard',
            issuerLogo: 'https://via.placeholder.com/80x50?text=MC',
            creditLimit: 75000,
            currentBalance: 25800,
            availableCredit: 49200,
            cardType: 'MasterCard',
            expiryDate: '06/26',
            status: 'Active'
          },
          {
            cardId: 'card003',
            cardNumber: '**** **** **** 9012',
            cardHolderName: 'John Doe',
            issuerName: 'American Express',
            issuerLogo: 'https://via.placeholder.com/80x50?text=AMEX',
            creditLimit: 25000,
            currentBalance: 7449.50,
            availableCredit: 17550.50,
            cardType: 'American Express',
            expiryDate: '03/27',
            status: 'Active'
          }
        ];
        return $q.resolve(mockCards);
      }
      
      return {
        getCardDetails: getCardDetails,
        getMockCards: getMockCards
      };
    }]);
})();