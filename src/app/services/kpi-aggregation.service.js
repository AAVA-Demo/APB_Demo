(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiAggregationService', ['CreditCardFactory', '$q', function(CreditCardFactory, $q) {
      var self = this;
      self.getKpiSummary = function() {
        var deferred = $q.defer();
        CreditCardFactory.fetchAllCards()
          .then(function(cards) {
            var kpiSummary = {
              totalMonthlySpend: 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstandingAmount: 0,
              cardCount: cards.length
            };
            cards.forEach(function(card) {
              kpiSummary.totalMonthlySpend += card.monthlySpend || 0;
              kpiSummary.totalCreditLimit += card.creditLimit || 0;
              kpiSummary.totalAvailableCredit += card.availableCredit || 0;
              kpiSummary.totalOutstandingAmount += card.outstandingAmount || 0;
            });
            deferred.resolve(kpiSummary);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
    }]);
})();