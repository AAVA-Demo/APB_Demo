(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIAggregationService', ['$q', 'CreditCardService', 'TransactionService', function($q, CreditCardService, TransactionService) {
      var self = this;
      self.getKPIs = function() {
        var deferred = $q.defer();
        $q.all([
          CreditCardService.getAllCards(),
          TransactionService.getCurrentMonthSummary()
        ]).then(function(results) {
          var cards = results[0];
          var transactionSummary = results[1];
          var totalCreditLimit = 0;
          var availableCredit = 0;
          cards.forEach(function(card) {
            totalCreditLimit += card.creditLimit;
            availableCredit += card.availableCredit;
          });
          var kpis = {
            monthlySpend: transactionSummary.currentMonthSpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: transactionSummary.totalOutstanding
          };
          deferred.resolve(kpis);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();