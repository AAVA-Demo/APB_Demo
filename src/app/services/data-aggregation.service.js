(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DataAggregationService', DataAggregationService);
  DataAggregationService.$inject = ['CreditCardDataService', '$q'];
  function DataAggregationService(CreditCardDataService, $q) {
    var self = this;
    self.getConsolidatedData = function() {
      return CreditCardDataService.fetchAllCards()
        .then(function(cards) {
          return cards;
        });
    };
  }
})();