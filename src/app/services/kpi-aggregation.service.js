(function() {
  'use strict';
  angular.module('creditCardApp').service('KpiAggregationService', ['CreditCardDataFactory', 'TransactionService', '$q', 'KpiModel', KpiAggregationService]);
  function KpiAggregationService(CreditCardDataFactory, TransactionService, $q, KpiModel) {
    var self = this;
    self.getKpis = function() {
      var promises = {
        cards: CreditCardDataFactory.getAllCards(),
        transactions: TransactionService.getMonthlySummary()
      };
      return $q.all(promises).then(function(results) {
        var cards = results.cards;
        var transactionSummary = results.transactions;
        var totalCreditLimit = 0;
        var availableCredit = 0;
        var outstandingAmount = 0;
        angular.forEach(cards, function(card) {
          totalCreditLimit += card.creditLimit || 0;
          availableCredit += card.availableCredit || 0;
          outstandingAmount += card.currentBalance || 0;
        });
        var kpiData = {
          monthlySpend: transactionSummary.totalSpend || 0,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount,
          lastUpdated: new Date()
        };
        return new KpiModel(kpiData);
      }).catch(function(error) {
        console.error('Error aggregating KPIs:', error);
        throw error;
      });
    };
  }
})();