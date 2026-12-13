(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('CardService', ['CardApiFactory', 'UserProfileService', '$q', 'NotificationService', function(CardApiFactory, UserProfileService, $q, NotificationService) {
      let cachedCards = null;
      this.getAllCards = function() {
        return CardApiFactory.fetchCards()
          .then(function(cards) {
            cachedCards = cards;
            return cards;
          })
          .catch(function(error) {
            NotificationService.error('Failed to load cards.');
            return $q.reject(error);
          });
      };
      this.getCardDetails = function(cardId) {
        return $q.all({
          card: CardApiFactory.fetchCardById(cardId),
          spending: CardApiFactory.fetchCardSpending(cardId)
        })
        .then(function(results) {
          return {
            card: results.card,
            spending: results.spending
          };
        })
        .catch(function(error) {
          NotificationService.error('Failed to load card details.');
          return $q.reject(error);
        });
      };
    }]);
})();