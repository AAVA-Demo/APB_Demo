(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('KpiCalculationService', ['CreditCardDataFactory', 'TransactionDataFactory', '$q', function(CreditCardDataFactory, TransactionDataFactory, $q) {
      this.calculateKpis = function() {
        var deferred = $q.defer();
        var kpis = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0
        };
        $q.all([
          CreditCardDataFactory.getCards(),
          TransactionDataFactory.getMonthlyTransactions()
        ]).then(function(results) {
          var cards = results[0];
          var transactions = results[1];
          kpis.totalCreditLimit = cards.reduce(function(sum, card) {
            return sum + card.creditLimit;
          }, 0);
          kpis.outstandingAmount = cards.reduce(function(sum, card) {
            return sum + card.outstandingAmount;
          }, 0);
          kpis.availableCredit = kpis.totalCreditLimit - kpis.outstandingAmount;
          kpis.monthlySpend = transactions.reduce(function(sum, txn) {
            return sum + txn.amount;
          }, 0);
          kpis.monthlySpend = parseFloat(kpis.monthlySpend.toFixed(2));
          kpis.totalCreditLimit = parseFloat(kpis.totalCreditLimit.toFixed(2));
          kpis.availableCredit = parseFloat(kpis.availableCredit.toFixed(2));
          kpis.outstandingAmount = parseFloat(kpis.outstandingAmount.toFixed(2));
          deferred.resolve(kpis);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();