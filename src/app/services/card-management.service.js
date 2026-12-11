(function() {
  'use strict';
  angular.module('creditCardApp').service('CardManagementService', ['CardDataService', 'UserProfileFactory', 'SecurityService', '$q', function(CardDataService, UserProfileFactory, SecurityService, $q) {
    var self = this;
    self.getUserCards = function(userId) {
      return UserProfileFactory.getUserProfile(userId).then(function(profile) {
        return CardDataService.fetchCards(profile.cardIds);
      }).then(function(cards) {
        return SecurityService.maskSensitiveData(cards);
      });
    };
    self.getCardDetail = function(cardId) {
      return CardDataService.getCardById(cardId).then(function(card) {
        return SecurityService.maskSensitiveData([card])[0];
      });
    };
  }]);
})();