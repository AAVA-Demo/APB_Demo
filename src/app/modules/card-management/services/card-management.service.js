(function() {
  'use strict';
  angular.module('app.cardManagement').service('CardManagementService', ['UserProfileFactory', 'CardRepositoryFactory', 'DataMaskingService', '$q', function(UserProfileFactory, CardRepositoryFactory, DataMaskingService, $q) {
    var self = this;
    self.loadUserCards = function() {
      var deferred = $q.defer();
      UserProfileFactory.getUserProfile().then(function(profile) {
        return CardRepositoryFactory.fetchCardsBatch(profile.cardIds);
      }).then(function(cards) {
        var maskedCards = DataMaskingService.maskCardData(cards);
        deferred.resolve(maskedCards);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
    self.compareCards = function(selectedCards) {
      var totalCreditLimit = 0;
      var totalAvailableCredit = 0;
      var totalOutstanding = 0;
      selectedCards.forEach(function(card) {
        totalCreditLimit += card.creditLimit || 0;
        totalAvailableCredit += card.availableCredit || 0;
        totalOutstanding += card.outstandingAmount || 0;
      });
      return {
        cards: selectedCards,
        totalCreditLimit: totalCreditLimit,
        totalAvailableCredit: totalAvailableCredit,
        totalOutstanding: totalOutstanding
      };
    };
  }]);
})();