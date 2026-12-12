(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var cardsCache = null;
      
      this.getUserCards = function() {
        if (cardsCache) {
          return $q.resolve(cardsCache);
        }
        return this.fetchUserCards();
      };
      
      this.fetchUserCards = function() {
        var mockCards = [
          {
            cardId: 'card001',
            userId: 'user123',
            cardNumber: '****1234',
            cardType: 'Visa',
            bankName: 'Chase Bank',
            creditLimit: 15000,
            availableCredit: 10200,
            outstandingAmount: 4800,
            expiryDate: new Date('2026-12-31')
          },
          {
            cardId: 'card002',
            userId: 'user123',
            cardNumber: '****5678',
            cardType: 'Mastercard',
            bankName: 'Bank of America',
            creditLimit: 20000,
            availableCredit: 15349.25,
            outstandingAmount: 4650.75,
            expiryDate: new Date('2027-06-30')
          },
          {
            cardId: 'card003',
            userId: 'user123',
            cardNumber: '****9012',
            cardType: 'Amex',
            bankName: 'American Express',
            creditLimit: 15000,
            availableCredit: 7000,
            outstandingAmount: 8000,
            expiryDate: new Date('2025-09-30')
          }
        ];
        cardsCache = mockCards;
        return $q.resolve(mockCards);
      };
      
      this.getCardById = function(cardId) {
        return this.getUserCards().then(function(cards) {
          return cards.find(function(c) { return c.cardId === cardId; });
        });
      };
      
      this.invalidateCache = function() {
        cardsCache = null;
      };
    }]);