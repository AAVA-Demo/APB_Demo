(function() {
  'use strict';
  angular.module('creditCardApp').service('KPICalculationService', ['CreditCardDataService', 'TransactionDataService', '$q', function(CreditCardDataService, TransactionDataService, $q) {
    var self = this;
    self.calculateKPIs = function() {
      var deferred = $q.defer();
      $q.all({
        cards: CreditCardDataService.getAllCards(),
        transactions: TransactionDataService.getCurrentMonthTransactions()
      }).then(function(results) {
        var cards = results.cards;
        var transactions = results.transactions;
        var totalCreditLimit = cards.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
        var totalAvailableCredit = cards.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
        var totalOutstanding = cards.reduce(function(sum, card) { return sum + card.outstandingAmount; }, 0);
        var monthlySpend = transactions.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
        var creditUtilizationPercent = totalCreditLimit > 0 ? ((totalOutstanding / totalCreditLimit) * 100).toFixed(2) : 0;
        var kpiData = {
          monthlySpend: parseFloat(monthlySpend.toFixed(2)),
          totalCreditLimit: parseFloat(totalCreditLimit.toFixed(2)),
          totalAvailableCredit: parseFloat(totalAvailableCredit.toFixed(2)),
          totalOutstanding: parseFloat(totalOutstanding.toFixed(2)),
          creditUtilizationPercent: parseFloat(creditUtilizationPercent),
          lastUpdated: new Date()
        };
        deferred.resolve(kpiData);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();