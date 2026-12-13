(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('kpiAggregationService', ['creditCardDataFactory', '$q', function(creditCardDataFactory, $q) {
      this.getKPIs = function() {
        const deferred = $q.defer();
        creditCardDataFactory.fetchCardData().then(function(cardSummaries) {
          const kpis = {
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0,
            lastUpdated: new Date()
          };
          cardSummaries.forEach(card => {
            kpis.monthlySpend += card.monthlySpend || 0;
            kpis.totalCreditLimit += card.creditLimit || 0;
            kpis.availableCredit += card.availableCredit || 0;
            kpis.outstandingAmount += card.outstandingAmount || 0;
          });
          deferred.resolve({ kpis: kpis, cardSummaries: cardSummaries });
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();