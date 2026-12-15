(function() {
  'use strict';
  angular.module('cardManagement').service('CardManagementService', ['CardRepositoryFactory', 'SpendAnalysisService', '$q', function(CardRepositoryFactory, SpendAnalysisService, $q) {
    var self = this;
    self.getAllCards = function(userId) {
      return CardRepositoryFactory.fetchCards(userId).then(function(cards) {
        var promises = cards.map(function(card) {
          return SpendAnalysisService.getCardSpendSummary(card.cardId).then(function(spendSummary) {
            card.spendSummary = spendSummary;
            return card;
          });
        });
        return $q.all(promises);
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
})();