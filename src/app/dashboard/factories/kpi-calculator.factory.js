(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .factory('KpiCalculatorFactory', [function() {
      return {
        calculateKpis: function(cards, transactions) {
          const currentMonth = new Date().getMonth();
          const currentYear = new Date().getFullYear();
          const monthlyTransactions = transactions.filter(function(t) {
            const tDate = new Date(t.date);
            return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
          });
          const monthlySpend = monthlyTransactions.reduce(function(sum, t) {
            return sum + t.amount;
          }, 0);
          const totalCreditLimit = cards.reduce(function(sum, c) {
            return sum + c.creditLimit;
          }, 0);
          const totalAvailableCredit = cards.reduce(function(sum, c) {
            return sum + c.availableCredit;
          }, 0);
          const totalOutstanding = cards.reduce(function(sum, c) {
            return sum + c.outstandingAmount;
          }, 0);
          return {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            totalAvailableCredit: totalAvailableCredit,
            totalOutstanding: totalOutstanding,
            cardCount: cards.length,
            lastUpdated: new Date()
          };
        }
      };
    }]);
})();