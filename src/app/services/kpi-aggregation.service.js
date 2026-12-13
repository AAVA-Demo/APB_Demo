(function() {
  'use strict';
  angular.module('creditCard.services')
    .service('KPIAggregationService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
      this.getKPIs = function() {
        return CreditCardDataFactory.fetchAllCards().then(cards => {
          const totalCreditLimit = cards.reduce((sum, card) => sum + card.creditLimit, 0);
          const outstandingAmount = cards.reduce((sum, card) => sum + card.outstandingBalance, 0);
          const availableCredit = totalCreditLimit - outstandingAmount;
          const monthlySpend = cards.reduce((sum, card) => sum + card.monthlySpend, 0);
          return {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            lastUpdated: new Date()
          };
        });
      };
    }]);
})();