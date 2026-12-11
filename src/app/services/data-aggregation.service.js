(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('DataAggregationService', ['CreditCardDataService', '$q', function(CreditCardDataService, $q) {
      return {
        getAggregatedKPIs: function() {
          return CreditCardDataService.getAllUserCards()
            .then(function(cards) {
              var kpis = cards.reduce(function(acc, card) {
                acc.monthlySpend += card.currentMonthSpend || 0;
                acc.totalCreditLimit += card.creditLimit || 0;
                acc.availableCredit += card.availableCredit || 0;
                acc.outstandingAmount += card.outstandingAmount || 0;
                return acc;
              }, {
                monthlySpend: 0,
                totalCreditLimit: 0,
                availableCredit: 0,
                outstandingAmount: 0,
                lastRefreshed: new Date()
              });
              return kpis;
            });
        }
      };
    }]);
})();