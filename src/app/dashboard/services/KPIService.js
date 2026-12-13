(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('KPIService', ['$q', 'CardDataService', 'TransactionService', KPIService]);
  function KPIService($q, CardDataService, TransactionService) {
    var self = this;
    self.getKPIData = function() {
      var deferred = $q.defer();
      $q.all([
        CardDataService.getAllCards(),
        TransactionService.getCurrentMonthTransactions()
      ]).then(function(results) {
        var cards = results[0];
        var transactions = results[1];
        var kpiData = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0,
          lastUpdated: new Date()
        };
        cards.forEach(function(card) {
          kpiData.totalCreditLimit += card.creditLimit || 0;
          kpiData.outstandingAmount += card.outstandingAmount || 0;
        });
        kpiData.availableCredit = kpiData.totalCreditLimit - kpiData.outstandingAmount;
        transactions.forEach(function(tx) {
          kpiData.monthlySpend += tx.amount || 0;
        });
        deferred.resolve(kpiData);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }
})();