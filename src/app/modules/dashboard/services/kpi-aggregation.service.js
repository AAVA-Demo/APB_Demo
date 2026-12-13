(function() {
  'use strict';
  angular.module('dashboard.module')
    .service('KpiAggregationService', ['CreditCardDataFactory', 'TransactionDataFactory', '$q', function(CreditCardDataFactory, TransactionDataFactory, $q) {
      const self = this;
      self.getKpis = function() {
        const deferred = $q.defer();
        const cardsPromise = CreditCardDataFactory.query().$promise;
        const currentMonth = new Date().toISOString().slice(0, 7);
        const transactionsPromise = TransactionDataFactory.query({month: currentMonth}).$promise;
        $q.all([cardsPromise, transactionsPromise]).then(function(results) {
          const cards = results[0];
          const transactions = results[1];
          let totalCreditLimit = 0;
          let availableCredit = 0;
          let outstandingAmount = 0;
          cards.forEach(function(card) {
            totalCreditLimit += card.creditLimit || 0;
            availableCredit += card.availableCredit || 0;
            outstandingAmount += card.outstandingBalance || 0;
          });
          let monthlySpend = 0;
          transactions.forEach(function(txn) {
            monthlySpend += txn.amount || 0;
          });
          const kpis = {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            lastUpdated: new Date()
          };
          deferred.resolve(kpis);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();