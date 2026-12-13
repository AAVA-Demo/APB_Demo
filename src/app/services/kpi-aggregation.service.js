(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIAggregationService', ['$q', 'CreditCardService', 'TransactionAggregationService', '$cacheFactory', function($q, CreditCardService, TransactionAggregationService, $cacheFactory) {
    var cache = $cacheFactory('kpiCache');
    var CACHE_KEY = 'kpiData';
    var CACHE_TTL = 30000;
    this.getKPIs = function() {
      var cached = cache.get(CACHE_KEY);
      if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
        return $q.resolve(cached.data);
      }
      return $q.all({
        cards: CreditCardService.getCards(),
        monthlySpend: TransactionAggregationService.getMonthlySpend()
      }).then(function(results) {
        var cards = results.cards;
        var totalCreditLimit = 0;
        var totalAvailableCredit = 0;
        var totalOutstanding = 0;
        cards.forEach(function(card) {
          totalCreditLimit += card.creditLimit || 0;
          totalAvailableCredit += card.availableCredit || 0;
          totalOutstanding += card.outstandingAmount || 0;
        });
        var kpi = {
          monthlySpend: results.monthlySpend,
          totalCreditLimit: totalCreditLimit,
          totalAvailableCredit: totalAvailableCredit,
          totalOutstanding: totalOutstanding,
          lastUpdated: new Date()
        };
        cache.put(CACHE_KEY, { data: kpi, timestamp: Date.now() });
        return kpi;
      }).catch(function(error) {
        if (cached) {
          cached.data.isStale = true;
          return cached.data;
        }
        return $q.reject(error);
      });
    };
  }]);
})();