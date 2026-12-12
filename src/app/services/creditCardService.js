(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
    const service = {
      getKPIs: getKPIs,
      getCardDetails: getCardDetails,
      getCardSpendAnalysis: getCardSpendAnalysis
    };
    const mockCards = [
      {cardId: 'C001', cardName: 'Platinum Rewards', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, currentMonthSpend: 8500, lastTransactionDate: new Date()},
      {cardId: 'C002', cardName: 'Gold Cashback', cardNumber: '**** **** **** 5678', cardType: 'Mastercard', creditLimit: 30000, availableCredit: 22000, outstandingBalance: 8000, currentMonthSpend: 4200, lastTransactionDate: new Date()},
      {cardId: 'C003', cardName: 'Travel Elite', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 75000, availableCredit: 60000, outstandingBalance: 15000, currentMonthSpend: 12000, lastTransactionDate: new Date()},
      {cardId: 'C004', cardName: 'Business Pro', cardNumber: '**** **** **** 3456', cardType: 'Visa', creditLimit: 100000, availableCredit: 85000, outstandingBalance: 15000, currentMonthSpend: 9500, lastTransactionDate: new Date()},
      {cardId: 'C005', cardName: 'Student Starter', cardNumber: '**** **** **** 7890', cardType: 'Mastercard', creditLimit: 15000, availableCredit: 12000, outstandingBalance: 3000, currentMonthSpend: 1800, lastTransactionDate: new Date()}
    ];
    function getKPIs() {
      const deferred = $q.defer();
      setTimeout(() => {
        const totalCreditLimit = mockCards.reduce((sum, card) => sum + card.creditLimit, 0);
        const availableCredit = mockCards.reduce((sum, card) => sum + card.availableCredit, 0);
        const outstandingAmount = mockCards.reduce((sum, card) => sum + card.outstandingBalance, 0);
        const monthlySpend = mockCards.reduce((sum, card) => sum + card.currentMonthSpend, 0);
        deferred.resolve({
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount,
          lastUpdated: new Date()
        });
      }, 500);
      return deferred.promise;
    }
    function getCardDetails(cardIds) {
      const deferred = $q.defer();
      setTimeout(() => {
        if (cardIds && cardIds.length > 0) {
          const cards = mockCards.filter(card => cardIds.includes(card.cardId));
          deferred.resolve(cards);
        } else {
          deferred.resolve(mockCards);
        }
      }, 300);
      return deferred.promise;
    }
    function getCardSpendAnalysis(cardId) {
      const deferred = $q.defer();
      setTimeout(() => {
        const mockAnalysis = {
          cardId: cardId,
          totalSpend: 8500,
          categoryBreakdown: [
            {category: 'Food & Dining', amount: 2500, percentage: 29.4},
            {category: 'Shopping', amount: 2000, percentage: 23.5},
            {category: 'Fuel', amount: 1500, percentage: 17.6},
            {category: 'Entertainment', amount: 1200, percentage: 14.1},
            {category: 'Utilities', amount: 800, percentage: 9.4},
            {category: 'Travel', amount: 500, percentage: 5.9}
          ],
          monthlyTrend: [
            {month: '2024-08', spend: 7200},
            {month: '2024-09', spend: 8100},
            {month: '2024-10', spend: 7800},
            {month: '2024-11', spend: 8500},
            {month: '2024-12', spend: 8500}
          ]
        };
        deferred.resolve(mockAnalysis);
      }, 400);
      return deferred.promise;
    }
    return service;
  }]);
})();