(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('creditCardDataService', ['$http', '$q', 'authService', function($http, $q, authService) {
      const self = this;
      const API_BASE = '/api';
      const mockCards = [
        { cardId: 'card-001', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', issuer: 'Chase', creditLimit: 10000, currentBalance: 3500, availableCredit: 6500, outstandingAmount: 3500, monthlySpend: 1200, dueDate: new Date('2024-02-15'), status: 'Active', lastUpdated: new Date() },
        { cardId: 'card-002', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'Mastercard', issuer: 'Citi', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, outstandingAmount: 5000, monthlySpend: 2300, dueDate: new Date('2024-02-20'), status: 'Active', lastUpdated: new Date() },
        { cardId: 'card-003', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', issuer: 'American Express', creditLimit: 20000, currentBalance: 8000, availableCredit: 12000, outstandingAmount: 8000, monthlySpend: 3100, dueDate: new Date('2024-02-25'), status: 'Active', lastUpdated: new Date() }
      ];
      self.fetchAllCardData = (userId) => {
        return $q((resolve) => {
          setTimeout(() => {
            resolve(mockCards);
          }, 300);
        });
      };
      self.fetchCardDetails = (cardId) => {
        return $q((resolve, reject) => {
          setTimeout(() => {
            const card = mockCards.find(c => c.cardId === cardId);
            if (card) {
              resolve(card);
            } else {
              reject({ error: 'Card not found' });
            }
          }, 200);
        });
      };
    }]);
})();