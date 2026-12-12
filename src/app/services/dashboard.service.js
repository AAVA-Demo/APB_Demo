(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DashboardService', ['CreditCardDataFactory', 'TransactionProcessingService', '$q', '$cacheFactory', function(CreditCardDataFactory, TransactionProcessingService, $q, $cacheFactory) {
      const self = this;
      const cache = $cacheFactory('dashboardCache');
      self.getKpiData = function() {
        const cachedData = cache.get('kpiData');
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return $q.all({
          cardSummaries: CreditCardDataFactory.fetchAllCardSummaries(),
          monthlySpend: TransactionProcessingService.fetchMonthlySpend()
        }).then(function(results) {
          const totalCreditLimit = results.cardSummaries.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
          const availableCredit = results.cardSummaries.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
          const outstandingAmount = results.cardSummaries.reduce(function(sum, card) { return sum + card.outstandingAmount; }, 0);
          const kpiData = {
            monthlySpend: results.monthlySpend.totalSpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            lastUpdated: new Date().toISOString()
          };
          cache.put('kpiData', kpiData);
          return kpiData;
        });
      };
    }]);
})();