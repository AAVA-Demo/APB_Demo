(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('cardManagementService', ['$q', 'cardRepositoryService', 'transactionService', 'authService', function($q, cardRepositoryService, transactionService, authService) {
      var self = this;
      
      self.getAllCards = function() {
        var deferred = $q.defer();
        var token = authService.getUserToken();
        
        cardRepositoryService.fetchUserCards(token)
          .then(function(cards) {
            var spendingPromises = cards.map(function(card) {
              return transactionService.getCardSpending(card.cardId)
                .then(function(spending) {
                  card.spending = spending;
                  return card;
                });
            });
            return $q.all(spendingPromises);
          })
          .then(function(enrichedCards) {
            deferred.resolve(enrichedCards);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        
        return deferred.promise;
      };
      
      self.getCardById = function(cardId) {
        return cardRepositoryService.fetchCardById(cardId);
      };
    }]);
})();