(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('KpiAggregationService', ['CreditCardDataFactory', 'TransactionProcessingService', '$q', function(CreditCardDataFactory, TransactionProcessingService, $q) {
      var self = this;
      self.getKpiData = function() {
        var deferred = $q.defer();
        $q.all([
          CreditCardDataFactory.getAllCards().$promise,
          TransactionProcessingService.getMonthlySpend()
        ]).then(function(results) {
          var cards = results[0];
          var monthlySpend = results[1];
          var totalCreditLimit = 0;
          var outstandingAmount = 0;
          angular.forEach(cards, function(card) {
            totalCreditLimit += card.creditLimit || 0;
            outstandingAmount += card.outstandingBalance || 0;
          });
          var availableCredit = totalCreditLimit - outstandingAmount;
          var kpiData = {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            lastUpdated: new Date()
          };
          deferred.resolve(kpiData);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();