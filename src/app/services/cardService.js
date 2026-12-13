(function() {
  'use strict';
  angular.module('multiCardModule')
    .service('CardService', ['UserProfileService', 'CreditCardService', '$q', function(UserProfileService, CreditCardService, $q) {
      this.getAllUserCards = function(userId) {
        var deferred = $q.defer();
        UserProfileService.getCardIds(userId).then(function(cardIds) {
          CreditCardService.getCardDetails(cardIds).then(function(cards) {
            deferred.resolve(cards);
          }, function(error) {
            deferred.reject(error);
          });
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();