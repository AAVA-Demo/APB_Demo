(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiAggregationService', ['CreditCardDataFactory', 'TransactionDataFactory', '$q', function(CreditCardDataFactory, TransactionDataFactory, $q) {
      var vm = this;
      vm.getKpiData = function() {
        return $q.all([
          CreditCardDataFactory.getAllCards(),
          TransactionDataFactory.getMonthlyTransactions()
        ]).then(function(results) {
          var cards = results[0].data;
          var transactions = results[1].data;
          var totalCreditLimit = cards.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
          var availableCredit = cards.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
          var outstandingAmount = cards.reduce(function(sum, card) { return sum + card.balance; }, 0);
          return {
            monthlySpend: transactions.currentMonth,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            lastUpdated: new Date()
          };
        });
      };
    }]);
})();