(function() {
  'use strict';
  angular.module('creditCardApp').service('CardManagementService', ['UserProfileAPI', 'CardDataAPI', 'CardTransactionService', '$q', function(UserProfileAPI, CardDataAPI, CardTransactionService, $q) {
    this.getUserCards = function() {
      var deferred = $q.defer();
      UserProfileAPI.getUserCards().then(function(cardIds) {
        var cardPromises = cardIds.map(function(cardId) {
          return $q.all({
            details: CardDataAPI.getCardDetails(cardId),
            spend: CardTransactionService.getCardSpend(cardId)
          }).then(function(result) {
            return angular.extend({}, result.details, result.spend);
          });
        });
        $q.all(cardPromises).then(function(cards) {
          deferred.resolve(cards);
        }).catch(function(error) {
          deferred.reject(error);
        });
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();