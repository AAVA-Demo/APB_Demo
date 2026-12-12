(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('DashboardService', ['$q', '$cacheFactory', 'CreditCardDataFactory', 'TransactionProcessingService', 'API_CONFIG', function($q, $cacheFactory, CreditCardDataFactory, TransactionProcessingService, API_CONFIG) {
      const cache = $cacheFactory('dashboardCache');
      const CACHE_KEY = 'dashboardKPIs';
      const CACHE_TTL = API_CONFIG.cacheTimeout;
      this.getKPIs = function() {
        const cached = cache.get(CACHE_KEY);
        const now = Date.now();
        if (cached && (now - cached.timestamp < CACHE_TTL)) {
          return $q.resolve(cached.data);
        }
        return $q.all({
          cards: CreditCardDataFactory.getAllCards(),
          monthlySpend: TransactionProcessingService.getMonthlySpend()
        })
          .then(function(results) {
            const cards = results.cards || [];
            const monthlySpendData = results.monthlySpend || {};
            const kpis = {
              monthlySpend: monthlySpendData.totalSpend || 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstandingAmount: 0,
              cardCount: cards.length,
              lastRefreshed: new Date()
            };
            cards.forEach(function(card) {
              kpis.totalCreditLimit += card.totalCreditLimit || 0;
              kpis.totalAvailableCredit += card.availableCredit || 0;
              kpis.totalOutstandingAmount += card.outstandingAmount || 0;
            });
            cache.put(CACHE_KEY, {
              data: kpis,
              timestamp: now
            });
            return kpis;
          })
          .catch(function(error) {
            console.error('Error aggregating KPIs:', error);
            return $q.reject(error);
          });
      };
      this.clearCache = function() {
        cache.remove(CACHE_KEY);
      };
    }]);
})();