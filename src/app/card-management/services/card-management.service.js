(function() {
  'use strict';
  angular.module('cardManagement.module')
    .service('CardManagementService', ['$http', '$q', 'CreditCardDataFactory', 'CardMetadataService', 'UserProfileService', CardManagementService]);
  function CardManagementService($http, $q, CreditCardDataFactory, CardMetadataService, UserProfileService) {
    this.getAllCards = function() {
      return UserProfileService.getUserProfile().then(function(profile) {
        const cardIds = profile.cardIds || [];
        const cardPromises = cardIds.map(function(cardId) {
          return CreditCardDataFactory.getCardData(cardId);
        });
        return $q.all(cardPromises).then(function(cards) {
          return CardMetadataService.getCardMetadata(cardIds).then(function(metadataArray) {
            return cards.map(function(card, index) {
              const metadata = metadataArray.find(function(m) { return m.cardId === card.cardId; }) || {};
              return Object.assign({}, card, metadata);
            });
          });
        });
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    this.getCardById = function(cardId) {
      return CreditCardDataFactory.getCardData(cardId).then(function(card) {
        return CardMetadataService.getCardMetadata([cardId]).then(function(metadataArray) {
          const metadata = metadataArray[0] || {};
          return Object.assign({}, card, metadata);
        });
      });
    };
    this.updateCardMetadata = function(cardId, metadata) {
      return CardMetadataService.updateCardMetadata(cardId, metadata);
    };
  }
})();