(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiAggregationService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
      this.getKpiSummary = function() {
        const deferred = $q.defer();
        CreditCardDataFactory.getAllCards().$promise
          .then(function(cards) {
            const summary = {
              totalMonthlySpend: 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstandingAmount: 0,
              cardCount: cards.length,
              lastRefreshed: new Date()
            };
            cards.forEach(function(card) {
              summary.totalMonthlySpend += card.monthlySpend || 0;
              summary.totalCreditLimit += card.creditLimit || 0;
              summary.totalAvailableCredit += card.availableCredit || 0;
              summary.totalOutstandingAmount += card.outstandingAmount || 0;
            });
            deferred.resolve(summary);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
    }]);
})();