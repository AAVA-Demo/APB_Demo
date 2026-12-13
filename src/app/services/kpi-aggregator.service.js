(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIAggregatorService', ['$cacheFactory', function($cacheFactory) {
    var self = this;
    var cache = $cacheFactory('kpiCache');
    var CACHE_KEY = 'aggregatedKPIs';
    var CACHE_TTL = 60000;
    self.fetchAggregatedKPIs = function(cards, monthlySpend) {
      var cached = cache.get(CACHE_KEY);
      if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
        return cached.data;
      }
      var totalCreditLimit = 0;
      var totalAvailableCredit = 0;
      var totalOutstanding = 0;
      cards.forEach(function(card) {
        totalCreditLimit += card.creditLimit || 0;
        totalAvailableCredit += card.availableCredit || 0;
        totalOutstanding += card.outstandingAmount || card.currentBalance || 0;
      });
      var kpis = {
        monthlySpend: monthlySpend,
        totalCreditLimit: totalCreditLimit,
        totalAvailableCredit: totalAvailableCredit,
        totalOutstanding: totalOutstanding,
        lastUpdated: new Date()
      };
      cache.put(CACHE_KEY, { data: kpis, timestamp: Date.now() });
      return kpis;
    };
  }]);
})();