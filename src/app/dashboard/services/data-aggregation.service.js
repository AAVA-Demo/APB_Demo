(function() {
  'use strict';
  angular.module('dashboard.module')
    .service('DataAggregationService', ['CreditCardDataFactory', 'KpiCalculationService', '$q', DataAggregationService]);
  function DataAggregationService(CreditCardDataFactory, KpiCalculationService, $q) {
    this.aggregateAllCards = function() {
      return CreditCardDataFactory.getAllCardsSummary().then(function(cardSummaries) {
        const kpis = KpiCalculationService.calculateKpis(cardSummaries);
        return {
          cards: cardSummaries,
          kpis: kpis,
          cardCount: cardSummaries.length
        };
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }
})();