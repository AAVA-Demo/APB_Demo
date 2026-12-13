(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardAggregationFactory', ['CardDataService', '$q', function(CardDataService, $q) {
      var factory = {};
      factory.aggregateCards = function(cardIds) {
        var promises = cardIds.map(function(cardId) {
          return CardDataService.getCardDetails(cardId);
        });
        return $q.all(promises);
      };
      return factory;
    }]);
})();