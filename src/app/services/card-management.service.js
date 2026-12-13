(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardManagementService', ['CardRepositoryFactory', 'SpendAnalysisService', 'UserProfileService', '$q', function(CardRepositoryFactory, SpendAnalysisService, UserProfileService, $q) {
      var self = this;
      self.getAllUserCards = function() {
        var deferred = $q.defer();
        UserProfileService.getUserProfile()
          .then(function(profile) {
            return CardRepositoryFactory.fetchCardsByUserId(profile.userId);
          })
          .then(function(cards) {
            var enrichedCards = cards.map(function(card) {
              var spendSummary = SpendAnalysisService.getCardSpendSummary(card.cardId);
              return angular.extend({}, card, { spendSummary: spendSummary });
            });
            deferred.resolve(enrichedCards);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      self.getCardById = function(cardId) {
        return CardRepositoryFactory.fetchCardById(cardId);
      };
    }]);
})();