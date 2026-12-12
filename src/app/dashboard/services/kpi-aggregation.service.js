(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').service('KpiAggregationService', ['CreditCardDataService', '$q', function(CreditCardDataService, $q) {
    this.getConsolidatedKpis = () => {
      const deferred = $q.defer();
      CreditCardDataService.fetchAllCardData().then(cards => {
        const kpis = {
          monthlySpend: cards.reduce((sum, card) => sum + (card.monthlySpend || 0), 0),
          totalCreditLimit: cards.reduce((sum, card) => sum + (card.creditLimit || 0), 0),
          availableCredit: cards.reduce((sum, card) => sum + (card.availableCredit || 0), 0),
          outstandingAmount: cards.reduce((sum, card) => sum + (card.outstandingAmount || 0), 0),
          lastUpdated: new Date()
        };
        deferred.resolve(kpis);
      }, error => {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();