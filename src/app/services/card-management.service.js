(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardManagementService', ['CreditCardRepository', 'UserProfileFactory', '$q', function(CreditCardRepository, UserProfileFactory, $q) {
      this.getUserCards = function(userId) {
        const deferred = $q.defer();
        UserProfileFactory.getLinkedCards({ userId: userId }).$promise
          .then(function(linkedCards) {
            const cardIds = linkedCards.map(function(c) { return c.cardId; }).join(',');
            if (cardIds) {
              return CreditCardRepository.getCardsByIds({ ids: cardIds }).$promise;
            } else {
              return [];
            }
          })
          .then(function(cards) {
            deferred.resolve(cards);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      this.addCard = function(userId, cardData) {
        const deferred = $q.defer();
        CreditCardRepository.create(cardData).$promise
          .then(function(newCard) {
            return UserProfileFactory.linkCard({ userId: userId, cardId: newCard.cardId }).$promise;
          })
          .then(function() {
            deferred.resolve();
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      this.deleteCard = function(userId, cardId) {
        const deferred = $q.defer();
        UserProfileFactory.unlinkCard({ userId: userId, cardId: cardId }).$promise
          .then(function() {
            return CreditCardRepository.delete({ id: cardId }).$promise;
          })
          .then(function() {
            deferred.resolve();
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
    }]);
})();