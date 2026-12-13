(function() {
  'use strict';
  angular.module('creditCardApp').service('KpiAggregationService', ['CreditCardService', 'TransactionService', '$q', function(CreditCardService, TransactionService, $q) {
    var self = this;
    self.getKpis = function() {
      return $q.all({
        cards: CreditCardService.getAllCardSummaries(),
        spend: TransactionService.getMonthlySpend('user123')
      }).then(function(data) {
        var totalCreditLimit = 0;
        var totalOutstanding = 0;
        var totalAvailable = 0;
        data.cards.forEach(function(card) {
          totalCreditLimit += card.creditLimit;
          totalOutstanding += card.currentBalance;
          totalAvailable += card.availableCredit;
        });
        return {
          monthlySpend: data.spend.currentMonth,
          totalCreditLimit: totalCreditLimit,
          availableCredit: totalAvailable,
          outstandingAmount: totalOutstanding,
          utilizationRate: totalCreditLimit > 0 ? (totalOutstanding / totalCreditLimit * 100) : 0,
          lastRefreshed: new Date()
        };
      });
    };
    self.calculateKpis = function() {
      return self.getKpis();
    };
  }]);
})();