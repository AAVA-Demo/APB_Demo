(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      const mockCards = [
        { cardId: 'C001', userId: 'U001', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardName: 'Travel Rewards', creditLimit: 50000, outstandingBalance: 12500, availableBalance: 37500, expiryDate: '12/26', status: 'Active' },
        { cardId: 'C002', userId: 'U001', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardName: 'Cashback Plus', creditLimit: 30000, outstandingBalance: 8000, availableBalance: 22000, expiryDate: '08/27', status: 'Active' },
        { cardId: 'C003', userId: 'U001', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardName: 'Premium Card', creditLimit: 100000, outstandingBalance: 25000, availableBalance: 75000, expiryDate: '03/28', status: 'Active' }
      ];
      return {
        getAllCards: function() {
          return $q.resolve({ data: mockCards });
        },
        getCardById: function(cardId) {
          const card = mockCards.find(c => c.cardId === cardId);
          return $q.resolve({ data: card });
        }
      };
    }]);
})();