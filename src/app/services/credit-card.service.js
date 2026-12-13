(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      const mockCards = [
        {
          cardId: 'CC001',
          cardNumber: '**** **** **** 1234',
          cardHolderName: 'John Doe',
          cardType: 'Visa',
          totalCreditLimit: 50000,
          availableCredit: 35000,
          outstandingAmount: 15000,
          monthlySpend: 12500,
          lastUpdated: new Date()
        },
        {
          cardId: 'CC002',
          cardNumber: '**** **** **** 5678',
          cardHolderName: 'John Doe',
          cardType: 'MasterCard',
          totalCreditLimit: 30000,
          availableCredit: 22000,
          outstandingAmount: 8000,
          monthlySpend: 6500,
          lastUpdated: new Date()
        },
        {
          cardId: 'CC003',
          cardNumber: '**** **** **** 9012',
          cardHolderName: 'John Doe',
          cardType: 'Amex',
          totalCreditLimit: 100000,
          availableCredit: 85000,
          outstandingAmount: 15000,
          monthlySpend: 18000,
          lastUpdated: new Date()
        }
      ];

      this.getAllCards = function() {
        return $q.resolve(mockCards);
      };

      this.getCardById = function(cardId) {
        const card = mockCards.find(c => c.cardId === cardId);
        return card ? $q.resolve(card) : $q.reject('Card not found');
      };
    }]);
})();