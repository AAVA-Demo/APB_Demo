(function() {
  'use strict';
  angular.module('dashboard')
    .service('dashboardService', ['creditCardDataService', 'transactionProcessingService', '$q', '$cacheFactory', function(creditCardDataService, transactionProcessingService, $q, $cacheFactory) {
      var cache = $cacheFactory('dashboardCache');
      var CACHE_KEY = 'kpiData';
      var CACHE_TTL = 300000;

      this.getKPIs = function() {
        var cachedData = cache.get(CACHE_KEY);
        if (cachedData && (Date.now() - cachedData.timestamp < CACHE_TTL)) {
          return $q.resolve(cachedData.data);
        }

        return $q.all({
          cards: creditCardDataService.fetchCards(),
          summary: transactionProcessingService.fetchTransactionSummary()
        }).then(function(results) {
          var cards = results.cards;
          var summary = results.summary;
          var totalCreditLimit = 0;
          var availableCredit = 0;

          cards.forEach(function(card) {
            totalCreditLimit += card.creditLimit;
            availableCredit += card.availableCredit;
          });

          var kpis = {
            monthlySpend: summary.monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: summary.outstandingAmount,
            lastUpdated: new Date()
          };

          cache.put(CACHE_KEY, {
            data: kpis,
            timestamp: Date.now()
          });

          return kpis;
        });
      };
    }]);
})();