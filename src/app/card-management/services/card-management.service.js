(function() {
  'use strict';
  angular.module('creditCardManagementModule')
    .service('CardManagementService', ['CardApiService', 'UserProfileService', 'CardCacheFactory', '$q', function(CardApiService, UserProfileService, CardCacheFactory, $q) {
      var self = this;
      self.getAllCards = function() {
        var cachedCards = CardCacheFactory.get('userCards');
        if (cachedCards) {
          return $q.resolve(cachedCards);
        }
        return CardApiService.fetchCards()
          .then(function(cards) {
            CardCacheFactory.put('userCards', cards);
            return cards;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.getCardDetails = function(cardId) {
        var cachedCard = CardCacheFactory.get(cardId);
        if (cachedCard) {
          return $q.resolve(cachedCard);
        }
        return CardApiService.fetchCardDetails(cardId)
          .then(function(card) {
            CardCacheFactory.put(cardId, card);
            return card;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.getCardSpendAnalysis = function(cardId) {
        var cacheKey = cardId + '_spend';
        var cachedAnalysis = CardCacheFactory.get(cacheKey);
        if (cachedAnalysis) {
          return $q.resolve(cachedAnalysis);
        }
        return CardApiService.fetchCardSpendAnalysis(cardId)
          .then(function(analysis) {
            CardCacheFactory.put(cacheKey, analysis);
            return analysis;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();