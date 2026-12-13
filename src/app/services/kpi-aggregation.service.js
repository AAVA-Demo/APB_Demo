(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiAggregationService', ['$q', 'CreditCardDataFactory', 'TransactionService', KpiAggregationService]);
  function KpiAggregationService($q, CreditCardDataFactory, TransactionService) {
    var service = {
      getKPIs: getKPIs
    };
    return service;
    function getKPIs() {
      var deferred = $q.defer();
      $q.all([
        CreditCardDataFactory.getAllCards(),
        TransactionService.getMonthlyTransactions()
      ])
      .then(function(results) {
        var cards = results[0];
        var transactions = results[1];
        var kpis = calculateKPIs(cards, transactions);
        deferred.resolve(kpis);
      })
      .catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    }
    function calculateKPIs(cards, transactions) {
      var totalCreditLimit = 0;
      var availableCredit = 0;
      var outstandingAmount = 0;
      var monthlySpend = 0;
      angular.forEach(cards, function(card) {
        totalCreditLimit += card.creditLimit || 0;
        availableCredit += card.availableCredit || 0;
        outstandingAmount += card.outstandingBalance || 0;
      });
      angular.forEach(transactions, function(txn) {
        monthlySpend += txn.amount || 0;
      });
      return {
        monthlySpend: monthlySpend,
        totalCreditLimit: totalCreditLimit,
        availableCredit: availableCredit,
        outstandingAmount: outstandingAmount,
        lastUpdated: new Date()
      };
    }
  }
})();