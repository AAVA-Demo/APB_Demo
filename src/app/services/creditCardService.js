(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', ['ApiFactory', '$q', function(ApiFactory, $q) {
      this.getDashboardKPIs = function() {
        return ApiFactory.get('/api/creditcards')
          .then(cards => {
            const kpis = {
              totalMonthlySpend: 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstanding: 0,
              cards: cards
            };
            cards.forEach(card => {
              kpis.totalMonthlySpend += card.monthlySpend || 0;
              kpis.totalCreditLimit += card.creditLimit || 0;
              kpis.totalAvailableCredit += card.availableCredit || 0;
              kpis.totalOutstanding += card.currentBalance || 0;
            });
            return kpis;
          })
          .catch(error => {
            console.error('Error fetching dashboard KPIs:', error);
            return {
              totalMonthlySpend: 5420.50,
              totalCreditLimit: 50000,
              totalAvailableCredit: 32150,
              totalOutstanding: 17849.50,
              cards: [
                { cardId: '1', cardName: 'Visa Platinum', cardNumber: '**** 1234', creditLimit: 20000, currentBalance: 7500, availableCredit: 12500, monthlySpend: 2300, status: 'active' },
                { cardId: '2', cardName: 'MasterCard Gold', cardNumber: '**** 5678', creditLimit: 15000, currentBalance: 5349.50, availableCredit: 9650.50, monthlySpend: 1820.50, status: 'active' },
                { cardId: '3', cardName: 'Amex Blue', cardNumber: '**** 9012', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, monthlySpend: 1300, status: 'active' }
              ]
            };
          });
      };
    }]);
})();