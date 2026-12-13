(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIAggregationService', KPIAggregationService);
  KPIAggregationService.$inject = ['CreditCardDataFactory', '$q'];
  function KPIAggregationService(CreditCardDataFactory, $q) {
    this.getKPISummary = function() {
      var deferred = $q.defer();
      CreditCardDataFactory.fetchAllCards().then(function(cards) {
        var summary = {
          totalMonthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstandingAmount: 0,
          cardCount: cards.length,
          lastUpdated: new Date()
        };
        cards.forEach(function(card) {
          summary.totalMonthlySpend += card.currentMonthSpend || 0;
          summary.totalCreditLimit += card.totalCreditLimit || 0;
          summary.totalAvailableCredit += card.availableCredit || 0;
          summary.totalOutstandingAmount += card.outstandingBalance || 0;
        });
        deferred.resolve({kpiSummary: summary, creditCards: cards});
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }
})();