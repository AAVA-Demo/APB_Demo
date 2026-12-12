angular.module('creditCardApp')
  .factory('KPICalculatorFactory', [function() {
    return {
      calculateKPIs: function(cards) {
        if (!cards || cards.length === 0) {
          return {totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstanding: 0};
        }
        return cards.reduce((acc, card) => {
          acc.totalMonthlySpend += card.monthlySpend || 0;
          acc.totalCreditLimit += card.creditLimit || 0;
          acc.totalAvailableCredit += card.availableCredit || 0;
          acc.totalOutstanding += card.outstandingAmount || 0;
          return acc;
        }, {totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstanding: 0});
      }
    };
  }]);