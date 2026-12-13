(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardAPIService', ['$http', '$q', function($http, $q) {
      const BASE_URL = '/api';
      this.fetchCardData = function() {
        return $q.resolve({
          cards: [
            {cardId: 'c1', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, outstandingAmount: 15000},
            {cardId: 'c2', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 30000, currentBalance: 8000, availableCredit: 22000, outstandingAmount: 8000},
            {cardId: 'c3', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 70000, currentBalance: 25000, availableCredit: 45000, outstandingAmount: 25000}
          ]
        });
      };
      this.fetchUserCards = function(userId) {
        return this.fetchCardData().then(function(data) {
          return data.cards;
        });
      };
      this.getCardSpendAnalysis = function(cardId) {
        return $q.resolve({
          cardId: cardId,
          monthlySpend: 12000,
          categoryBreakdown: [
            {category: 'Food & Dining', amount: 4500},
            {category: 'Fuel', amount: 2000},
            {category: 'Shopping', amount: 3000},
            {category: 'Travel', amount: 1500},
            {category: 'Entertainment', amount: 1000}
          ],
          transactionCount: 45
        });
      };
    }]);