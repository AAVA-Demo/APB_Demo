(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', ['ApiFactory', '$q', function(ApiFactory, $q) {
      
      this.getAllCards = function() {
        return ApiFactory.get('/api/creditcards')
          .then(cards => {
            const kpis = this.calculateKPIs(cards);
            return { cards: cards, kpis: kpis };
          })
          .catch(error => {
            console.error('Failed to fetch credit cards:', error);
            return $q.reject(error);
          });
      };
      
      this.calculateKPIs = function(cards) {
        if (!cards || cards.length === 0) {
          return {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstanding: 0,
            cardCount: 0
          };
        }
        
        return {
          totalMonthlySpend: cards.reduce((sum, card) => sum + (card.monthlySpend || 0), 0),
          totalCreditLimit: cards.reduce((sum, card) => sum + (card.totalLimit || 0), 0),
          totalAvailableCredit: cards.reduce((sum, card) => sum + (card.availableCredit || 0), 0),
          totalOutstanding: cards.reduce((sum, card) => sum + (card.outstandingAmount || 0), 0),
          cardCount: cards.length
        };
      };
      
      this.getMockData = function() {
        const mockCards = [
          {
            cardId: 'CC001',
            cardNumber: '**** **** **** 1234',
            cardHolderName: 'John Doe',
            cardType: 'Visa',
            totalLimit: 50000,
            availableCredit: 35000,
            outstandingAmount: 15000,
            monthlySpend: 8500,
            expiryDate: '2026-12-31'
          },
          {
            cardId: 'CC002',
            cardNumber: '**** **** **** 5678',
            cardHolderName: 'John Doe',
            cardType: 'Mastercard',
            totalLimit: 30000,
            availableCredit: 22000,
            outstandingAmount: 8000,
            monthlySpend: 4200,
            expiryDate: '2027-06-30'
          }
        ];
        const kpis = this.calculateKPIs(mockCards);
        return $q.resolve({ cards: mockCards, kpis: kpis });
      };
    }]);
})();