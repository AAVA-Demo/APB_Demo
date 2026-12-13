(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('KpiAggregationService', ['$q', 'CreditCardDataService', 'TransactionDataService', function($q, CreditCardDataService, TransactionDataService) {
      const service = this;

      service.getConsolidatedKpis = function() {
        return $q.all({
          cards: CreditCardDataService.fetchAllCards(),
          monthlySpend: TransactionDataService.fetchMonthlySpend()
        }).then(function(results) {
          const cards = results.cards;
          const monthlySpendData = results.monthlySpend;

          const totalCreditLimit = cards.reduce((sum, card) => sum + (card.creditLimit || 0), 0);
          const availableCredit = cards.reduce((sum, card) => sum + (card.availableCredit || 0), 0);
          const outstandingAmount = cards.reduce((sum, card) => sum + (card.outstandingAmount || 0), 0);

          let spendTrend = 'stable';
          if (monthlySpendData.currentMonth > monthlySpendData.previousMonth) {
            spendTrend = 'up';
          } else if (monthlySpendData.currentMonth < monthlySpendData.previousMonth) {
            spendTrend = 'down';
          }

          return {
            monthlySpend: monthlySpendData.currentMonth,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            spendTrend: spendTrend,
            lastUpdated: new Date()
          };
        });
      };
    }]);
})();