(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiAggregationService', ['$q', 'CreditCardDataFactory', 'TransactionProcessingService', KpiAggregationService]);
  function KpiAggregationService($q, CreditCardDataFactory, TransactionProcessingService) {
    var self = this;
    self.getKpiData = function() {
      var deferred = $q.defer();
      $q.all([
        CreditCardDataFactory.fetchAllCards(),
        TransactionProcessingService.fetchMonthlyTransactions()
      ]).then(function(results) {
        var cards = results[0];
        var transactions = results[1];
        var kpiData = {
          monthlySpend: transactions.reduce(function(sum, t) { return sum + t.amount; }, 0),
          totalCreditLimit: cards.reduce(function(sum, c) { return sum + c.creditLimit; }, 0),
          outstandingAmount: cards.reduce(function(sum, c) { return sum + c.currentBalance; }, 0),
          availableCredit: 0,
          lastUpdated: new Date()
        };
        kpiData.availableCredit = kpiData.totalCreditLimit - kpiData.outstandingAmount;
        deferred.resolve(kpiData);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }
})();