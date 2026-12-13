(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('CardManagementService', ['$q', 'CreditCardDataService', 'UserProfileService', 'CardSpendAnalysisService', function($q, CreditCardDataService, UserProfileService, CardSpendAnalysisService) {
      var self = this;
      var allCards = [];
      self.getUserCards = function() {
        var deferred = $q.defer();
        UserProfileService.getUserProfile()
          .then(function(profile) {
            return CreditCardDataService.getCardsByIds(profile.cardIds);
          })
          .then(function(cards) {
            allCards = cards;
            var portfolio = calculatePortfolio(cards);
            var spendPromises = cards.map(function(card) {
              return CardSpendAnalysisService.getCardSpendSummary(card.cardId)
                .then(function(summary) {
                  card.spendSummary = summary;
                  return card;
                })
                .catch(function() {
                  card.spendSummary = null;
                  return card;
                });
            });
            return $q.all(spendPromises).then(function(cardsWithSpend) {
              return {
                portfolio: portfolio,
                cards: cardsWithSpend
              };
            });
          })
          .then(function(data) {
            deferred.resolve(data);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      self.filterCards = function(type, issuer) {
        return allCards.filter(function(card) {
          var typeMatch = !type || card.cardType === type;
          var issuerMatch = !issuer || card.issuer === issuer;
          return typeMatch && issuerMatch;
        });
      };
      function calculatePortfolio(cards) {
        var aggregatedLimit = 0;
        var aggregatedBalance = 0;
        var aggregatedAvailable = 0;
        cards.forEach(function(card) {
          aggregatedLimit += card.creditLimit || 0;
          aggregatedBalance += card.currentBalance || 0;
          aggregatedAvailable += card.availableCredit || 0;
        });
        return {
          totalCards: cards.length,
          aggregatedLimit: aggregatedLimit,
          aggregatedBalance: aggregatedBalance,
          aggregatedAvailable: aggregatedAvailable
        };
      }
    }]);
})();