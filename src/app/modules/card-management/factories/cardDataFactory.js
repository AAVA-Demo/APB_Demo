(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('cardDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var factory = {};
      var mockCards = [
        {
          cardId: 'CC001',
          cardNumber: '**** **** **** 1234',
          cardHolderName: 'John Doe',
          cardType: 'Visa Platinum',
          bankName: 'HDFC Bank',
          creditLimit: 50000,
          availableCredit: 35000,
          outstandingAmount: 15000,
          monthlySpend: 12500,
          status: 'Active',
          expiryDate: '12/2026',
          isActive: true
        },
        {
          cardId: 'CC002',
          cardNumber: '**** **** **** 5678',
          cardHolderName: 'John Doe',
          cardType: 'Mastercard Gold',
          bankName: 'ICICI Bank',
          creditLimit: 75000,
          availableCredit: 60000,
          outstandingAmount: 15000,
          monthlySpend: 18000,
          status: 'Active',
          expiryDate: '06/2027',
          isActive: true
        },
        {
          cardId: 'CC003',
          cardNumber: '**** **** **** 9012',
          cardHolderName: 'John Doe',
          cardType: 'American Express',
          bankName: 'American Express',
          creditLimit: 100000,
          availableCredit: 85000,
          outstandingAmount: 15000,
          monthlySpend: 22000,
          status: 'Active',
          expiryDate: '03/2028',
          isActive: true
        }
      ];
      factory.fetchAllCards = function() {
        return $q.resolve(mockCards);
      };
      factory.getCardById = function(cardId) {
        var card = mockCards.find(function(c) { return c.cardId === cardId; });
        return $q.resolve(card);
      };
      return factory;
    }]);
})();