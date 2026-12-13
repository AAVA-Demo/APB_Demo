(function() {
  'use strict';
  angular.module('app.multicard').service('MultiCardService', ['CardRepositoryFactory', 'TransactionProcessingFactory', 'UserProfileService', '$q', function(CardRepositoryFactory, TransactionProcessingFactory, UserProfileService, $q) {
    var self = this;
    self.loadAllCards = function(userId) {
      var deferred = $q.defer();
      UserProfileService.getUserCards(userId).then(function(cardIds) {
        CardRepositoryFactory.fetchCards(cardIds).then(function(cards) {
          TransactionProcessingFactory.fetchCardWiseSpend(cardIds).then(function(spendData) {
            angular.forEach(cards, function(card) {
              if (spendData[card.cardId]) {
                card.spendAnalysis = spendData[card.cardId];
              }
            });
            deferred.resolve(cards);
          }, function(error) {
            deferred.resolve(cards);
          });
        }, function(error) {
          deferred.reject(error);
        });
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
    self.getCardDetails = function(cardId) {
      var deferred = $q.defer();
      CardRepositoryFactory.fetchCards([cardId]).then(function(cards) {
        if (cards && cards.length > 0) {
          var card = cards[0];
          TransactionProcessingFactory.getCardSpendAnalysis(cardId).then(function(analysis) {
            card.spendAnalysis = analysis;
            deferred.resolve(card);
          }, function(error) {
            deferred.resolve(card);
          });
        } else {
          deferred.reject('Card not found');
        }
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
    self.compareCards = function(cardIds) {
      var deferred = $q.defer();
      CardRepositoryFactory.fetchCards(cardIds).then(function(cards) {
        var comparison = { cards: [] };
        angular.forEach(cards, function(card) {
          comparison.cards.push({
            cardId: card.cardId,
            cardType: card.cardType,
            utilizationRate: ((card.outstandingAmount / card.creditLimit) * 100).toFixed(2),
            monthlySpend: card.currentMonthSpend,
            availableCredit: card.availableCredit
          });
        });
        deferred.resolve(comparison);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();