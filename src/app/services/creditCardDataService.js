(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardDataService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      const API_BASE = '/api';
      const mockCards = [
        { cardId: 'card-001', cardName: 'Platinum Rewards', cardType: 'Visa', maskedCardNumber: 'XXXX-XXXX-XXXX-1234', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, currentMonthSpend: 8500, dueDate: '2026-01-15' },
        { cardId: 'card-002', cardName: 'Travel Elite', cardType: 'MasterCard', maskedCardNumber: 'XXXX-XXXX-XXXX-5678', creditLimit: 75000, availableCredit: 60000, outstandingAmount: 15000, currentMonthSpend: 12000, dueDate: '2026-01-20' },
        { cardId: 'card-003', cardName: 'Cashback Plus', cardType: 'Amex', maskedCardNumber: 'XXXX-XXXX-XXXX-9012', creditLimit: 40000, availableCredit: 30000, outstandingAmount: 10000, currentMonthSpend: 5500, dueDate: '2026-01-18' }
      ];
      this.getAllCards = function(userId) {
        return $q.resolve(angular.copy(mockCards));
      };
      this.getCardById = function(cardId) {
        const card = mockCards.find(c => c.cardId === cardId);
        return card ? $q.resolve(angular.copy(card)) : $q.reject('Card not found');
      };
    }]);
})();