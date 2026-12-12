(function() {
  'use strict';
  angular.module('creditCardModule')
    .service('cardManagementService', ['cardDataFactory', 'userProfileService', '$q', function(cardDataFactory, userProfileService, $q) {
      var self = this;
      var cachedCards = null;
      var selectedCard = null;
      self.getAllCards = function() {
        var deferred = $q.defer();
        if (cachedCards) {
          deferred.resolve(cachedCards);
        } else {
          cardDataFactory.query().$promise.then(function(cards) {
            cachedCards = cards;
            deferred.resolve(cards);
          }).catch(function(error) {
            deferred.reject(error);
          });
        }
        return deferred.promise;
      };
      self.selectCard = function(cardId) {
        var deferred = $q.defer();
        if (cachedCards) {
          selectedCard = cachedCards.find(function(card) {
            return card.cardId === cardId;
          });
          if (selectedCard) {
            userProfileService.updateSelectedCard(cardId);
            deferred.resolve(selectedCard);
          } else {
            deferred.reject('Card not found');
          }
        } else {
          self.getAllCards().then(function(cards) {
            selectedCard = cards.find(function(card) {
              return card.cardId === cardId;
            });
            if (selectedCard) {
              userProfileService.updateSelectedCard(cardId);
              deferred.resolve(selectedCard);
            } else {
              deferred.reject('Card not found');
            }
          });
        }
        return deferred.promise;
      };
      self.getSelectedCard = function() {
        return selectedCard;
      };
    }]);
})();