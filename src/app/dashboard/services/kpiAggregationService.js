(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('KpiAggregationService', ['CardDataFactory', 'TransactionDataFactory', '$q', function(CardDataFactory, TransactionDataFactory, $q) {
      let cachedKpis = null;
      let cacheTimestamp = null;
      const CACHE_DURATION = 30000;
      this.getKpis = function() {
        const now = Date.now();
        if (cachedKpis && cacheTimestamp && (now - cacheTimestamp < CACHE_DURATION)) {
          return $q.resolve(angular.copy(cachedKpis));
        }
        const promises = {
          cards: CardDataFactory.fetchCards(),
          transactions: TransactionDataFactory.fetchMonthlyTransactions()
        };
        return $q.all(promises).then(function(results) {
          const cards = results.cards;
          const transactions = results.transactions;
          let totalCreditLimit = 0;
          let totalOutstanding = 0;
          cards.forEach(function(card) {
            totalCreditLimit += card.creditLimit;
            totalOutstanding += card.outstandingBalance;
          });
          let monthlySpend = 0;
          transactions.forEach(function(txn) {
            monthlySpend += txn.amount;
          });
          const kpis = {
            monthlySpend: parseFloat(monthlySpend.toFixed(2)),
            totalCreditLimit: totalCreditLimit,
            availableCredit: totalCreditLimit - totalOutstanding,
            outstandingAmount: totalOutstanding,
            lastUpdated: new Date()
          };
          cachedKpis = kpis;
          cacheTimestamp = Date.now();
          return angular.copy(kpis);
        });
      };
      this.invalidateCache = function() {
        cachedKpis = null;
        cacheTimestamp = null;
      };
    }]);
})();