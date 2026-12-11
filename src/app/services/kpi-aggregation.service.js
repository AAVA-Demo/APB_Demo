(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIAggregationService', KPIAggregationService);
  KPIAggregationService.$inject = ['CreditCardDataFactory', '$q'];
  function KPIAggregationService(CreditCardDataFactory, $q) {
    var service = { getKPIs: getKPIs };
    return service;
    function getKPIs() {
      var deferred = $q.defer();
      $q.all({
        cards: CreditCardDataFactory.fetchAllCards(),
        transactions: CreditCardDataFactory.fetchMonthlyTransactions()
      }).then(function(results) {
        var cards = results.cards;
        var transactions = results.transactions;
        var kpis = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0,
          lastUpdated: new Date()
        };
        angular.forEach(cards, function(card) {
          kpis.totalCreditLimit += card.creditLimit || 0;
          kpis.availableCredit += card.availableCredit || 0;
          kpis.outstandingAmount += card.outstandingBalance || 0;
        });
        angular.forEach(transactions, function(txn) {
          kpis.monthlySpend += txn.amount || 0;
        });
        deferred.resolve(kpis);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    }
  }
})();