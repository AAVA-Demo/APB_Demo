(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('CardDetailsService', ['CreditCardApiFactory', '$q', function(CreditCardApiFactory, $q) {
      let cardCache = {};
      this.getCardDetails = function(cardId) {
        if (cardCache[cardId]) {
          const deferred = $q.defer();
          deferred.resolve(angular.copy(cardCache[cardId]));
          return deferred.promise;
        }
        return CreditCardApiFactory.getCardById(cardId).then(function(card) {
          cardCache[cardId] = card;
          return card;
        });
      };
      this.getAllCards = function() {
        return CreditCardApiFactory.getCards();
      };
    }]);
})();