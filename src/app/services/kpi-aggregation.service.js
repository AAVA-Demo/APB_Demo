(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiAggregationService', ['CreditCardDataFactory', 'TransactionDataFactory', '$q', function(CreditCardDataFactory, TransactionDataFactory, $q) {
      var vm = this;
      vm.getKpis = function() {
        var deferred = $q.defer();
        $q.all([
          CreditCardDataFactory.getCards(),
          TransactionDataFactory.getMonthlyTransactions()
        ]).then(function(results) {
          var cards = results[0];
          var transactions = results[1];
          var totalCreditLimit = 0;
          var totalOutstanding = 0;
          var totalAvailable = 0;
          angular.forEach(cards, function(card) {
            totalCreditLimit += card.creditLimit || 0;
            totalOutstanding += card.outstandingBalance || 0;
            totalAvailable += card.availableCredit || 0;
          });
          var monthlySpend = 0;
          angular.forEach(transactions, function(txn) {
            monthlySpend += txn.amount || 0;
          });
          var kpiData = {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: totalAvailable,
            outstandingAmount: totalOutstanding,
            lastUpdated: new Date()
          };
          deferred.resolve(kpiData);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();