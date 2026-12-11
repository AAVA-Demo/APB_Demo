(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DashboardService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
      var self = this;
      self.getKPIs = function() {
        return CreditCardDataFactory.fetchAllCards().then(function(cards) {
          var monthlySpend = cards.reduce(function(sum, card) { return sum + card.balance; }, 0);
          var totalCreditLimit = cards.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
          var availableCredit = cards.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
          var outstandingAmount = monthlySpend;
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