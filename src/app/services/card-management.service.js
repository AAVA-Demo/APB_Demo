(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardManagementService', CardManagementService);
  CardManagementService.$inject = ['CreditCardDataFactory', 'CardAnalyticsService', '$q'];
  function CardManagementService(CreditCardDataFactory, CardAnalyticsService, $q) {
    var selectedCard = null;
    this.getAllCards = function() {
      var deferred = $q.defer();
      CreditCardDataFactory.fetchAllCards().then(function(cards) {
        var enrichedCards = cards.map(function(card) {
          var analytics = CardAnalyticsService.calculateCardMetrics(card);
          return angular.extend({}, card, {analytics: analytics});
        });
        deferred.resolve(enrichedCards);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
    this.setSelectedCard = function(card) {
      selectedCard = card;
    };
    this.getSelectedCard = function() {
      return selectedCard;
    };
  }
})();