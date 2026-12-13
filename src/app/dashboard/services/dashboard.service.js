(function() {
  'use strict';
  angular.module('dashboardModule').service('DashboardService', ['CardDataFactory', 'TransactionFactory', '$q', function(CardDataFactory, TransactionFactory, $q) {
    var self = this;
    var cachedKPIs = null;
    var cacheTimestamp = null;
    var CACHE_DURATION = 30000;
    self.getKPIs = function() {
      var now = Date.now();
      if (cachedKPIs && cacheTimestamp && (now - cacheTimestamp < CACHE_DURATION)) {
        return $q.resolve(cachedKPIs);
      }
      return $q.all({
        cards: CardDataFactory.fetchCardSummaries(),
        transactions: TransactionFactory.fetchMonthlySpend()
      }).then(function(results) {
        var cards = results.cards.data;
        var monthlySpend = results.transactions.data.monthlySpend;
        var totalCreditLimit = 0;
        var availableCredit = 0;
        var outstandingAmount = 0;
        angular.forEach(cards, function(card) {
          totalCreditLimit += card.creditLimit;
          availableCredit += card.availableCredit;
          outstandingAmount += card.outstandingBalance;
        });
        cachedKPIs = {
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount,
          lastUpdated: new Date()
        };
        cacheTimestamp = now;
        return cachedKPIs;
      });
    };
    self.clearCache = function() {
      cachedKPIs = null;
      cacheTimestamp = null;
    };
  }]);
})();