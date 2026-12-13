(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIAggregationService', ['$q', 'CreditCardService', 'TransactionProcessingService', function($q, CreditCardService, TransactionProcessingService) {
    var service = this;
    service.loadKPIs = function() {
      var deferred = $q.defer();
      $q.all([
        CreditCardService.getAllCards(),
        TransactionProcessingService.getTransactionSummary()
      ]).then(function(results) {
        var cards = results[0];
        var summary = results[1];
        var kpis = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstanding: 0,
          cardCount: cards.length
        };
        cards.forEach(function(card) {
          kpis.totalCreditLimit += card.creditLimit || 0;
          kpis.totalAvailableCredit += card.availableCredit || 0;
          kpis.totalOutstanding += card.outstandingAmount || 0;
        });
        if (summary && summary.length) {
          summary.forEach(function(item) {
            kpis.monthlySpend += item.monthlySpend || 0;
          });
        }
        deferred.resolve(kpis);
      }).catch(function(error) {
        console.error('Error loading KPIs:', error);
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();