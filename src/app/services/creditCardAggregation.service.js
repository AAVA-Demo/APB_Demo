(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardAggregationService', ['CreditCardDataFactory', 'TransactionProcessingService', '$q', function(CreditCardDataFactory, TransactionProcessingService, $q) {
      var cachedKPIs = null;
      var cacheTimestamp = null;
      var CACHE_DURATION = 30000;
      this.getAggregatedKPIs = function() {
        var now = Date.now();
        if (cachedKPIs && cacheTimestamp && (now - cacheTimestamp < CACHE_DURATION)) {
          return $q.resolve(cachedKPIs);
        }
        return $q.all({
          cards: CreditCardDataFactory.fetchAllCards(),
          transactions: TransactionProcessingService.calculateMonthlySpend()
        }).then(function(results) {
          var cards = results.cards;
          var monthlySpend = results.transactions.monthlySpend;
          var outstandingAmount = results.transactions.outstandingAmount;
          var totalCreditLimit = cards.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
          var availableCredit = cards.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
          var kpis = {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            cards: cards
          };
          cachedKPIs = kpis;
          cacheTimestamp = now;
          return kpis;
        });
      };
      this.refreshKPIs = function() {
        cachedKPIs = null;
        cacheTimestamp = null;
        return this.getAggregatedKPIs();
      };
    }]);
})();