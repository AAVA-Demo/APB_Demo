(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('CardManagementService', ['CardDataService', 'UserProfileService', '$q', 'CardFactory', function(CardDataService, UserProfileService, $q, CardFactory) {
      var self = this;
      var selectedCard = null;
      var cardsCache = [];
      self.getAllCards = function() {
        var deferred = $q.defer();
        UserProfileService.validateUser()
          .then(function(user) {
            return CardDataService.fetchCards(user.userId);
          })
          .then(function(cards) {
            cardsCache = cards.map(function(cardData) {
              return new CardFactory(cardData);
            });
            deferred.resolve(cardsCache);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      self.setSelectedCard = function(cardId) {
        selectedCard = cardsCache.find(function(card) {
          return card.cardId === cardId;
        });
        cardsCache.forEach(function(card) {
          card.isSelected = (card.cardId === cardId);
        });
        return selectedCard;
      };
      self.getSelectedCard = function() {
        return selectedCard;
      };
      self.getCardById = function(cardId) {
        var deferred = $q.defer();
        var cachedCard = cardsCache.find(function(card) {
          return card.cardId === cardId;
        });
        if (cachedCard) {
          deferred.resolve(cachedCard);
        } else {
          CardDataService.getCardById(cardId)
            .then(function(cardData) {
              deferred.resolve(new CardFactory(cardData));
            })
            .catch(function(error) {
              deferred.reject(error);
            });
        }
        return deferred.promise;
      };
    }]);
})();