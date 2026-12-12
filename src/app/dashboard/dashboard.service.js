(function() {
  'use strict';
  angular.module('app.dashboard').service('DashboardService', ['CreditCardFactory', '$q', function(CreditCardFactory, $q) {
    this.getKPIs = function() {
      return CreditCardFactory.getAllCards().then(cards => {
        const kpis = {
          totalMonthlySpend: cards.reduce((sum, card) => sum + card.monthlySpend, 0),
          totalCreditLimit: cards.reduce((sum, card) => sum + card.creditLimit, 0),
          totalAvailableCredit: cards.reduce((sum, card) => sum + card.availableCredit, 0),
          totalOutstanding: cards.reduce((sum, card) => sum + card.outstandingAmount, 0),
          cardCount: cards.length
        };
        return kpis;
      });
    };
  }]);
})();