(function() {
  'use strict';
  angular.module('creditCardApp').service('KpiAggregationService', ['CreditCardDataFactory', 'CreditCalculationService', '$q', function(CreditCardDataFactory, CreditCalculationService, $q) {
    this.getKpis = function() {
      return CreditCardDataFactory.fetchAllCards().then(cards => {
        return CreditCalculationService.calculateAggregates(cards);
      });
    };
  }]);
})();