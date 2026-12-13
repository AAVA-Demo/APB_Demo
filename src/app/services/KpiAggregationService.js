(function() {
  'use strict';
  angular.module('creditCardApp').service('KpiAggregationService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
    var self = this;
    self.getAggregatedKpis = function() {
      return CreditCardDataFactory.fetchAllCards().then(function(cards) {
        var monthlySpend = 0, totalLimit = 0, availableCredit = 0, outstanding = 0;
        cards.forEach(function(card) {
          monthlySpend += card.spend;
          totalLimit += card.limit;
          outstanding += card.outstanding;
        });
        availableCredit = totalLimit - outstanding;
        return {
          monthlySpend: {label: 'Monthly Spend', value: monthlySpend, currency: 'USD', trend: 'up', percentageChange: 5.2},
          totalCreditLimit: {label: 'Total Credit Limit', value: totalLimit, currency: 'USD', trend: 'neutral', percentageChange: 0},
          availableCredit: {label: 'Available Credit', value: availableCredit, currency: 'USD', trend: 'down', percentageChange: -3.1},
          outstandingAmount: {label: 'Outstanding Amount', value: outstanding, currency: 'USD', trend: 'up', percentageChange: 7.8}
        };
      });
    };
  }]);
})();