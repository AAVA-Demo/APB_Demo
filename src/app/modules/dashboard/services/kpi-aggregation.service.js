(function() {
  'use strict';
  angular.module('app.dashboard')
    .service('KPIAggregationService', ['$q', 'CardDataService', 'TransactionProcessingService', function($q, CardDataService, TransactionProcessingService) {
      this.getKPIs = function() {
        return $q.all({
          cards: CardDataService.getCardSummary(),
          transactions: TransactionProcessingService.getTransactionSummary()
        }).then(function(results) {
          const cards = results.cards;
          const transactions = results.transactions;
          let totalCreditLimit = 0;
          let availableCredit = 0;
          let outstandingAmount = 0;
          cards.forEach(function(card) {
            totalCreditLimit += card.creditLimit;
            availableCredit += card.availableCredit;
            outstandingAmount += card.outstandingAmount;
          });
          const utilizationPercent = totalCreditLimit > 0 ? ((totalCreditLimit - availableCredit) / totalCreditLimit * 100).toFixed(2) : 0;
          return {
            monthlySpend: transactions.currentMonthSpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            utilizationPercent: parseFloat(utilizationPercent),
            lastUpdated: new Date().toISOString()
          };
        });
      };
    }]);
})();