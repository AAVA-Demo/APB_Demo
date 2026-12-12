(function() {
  'use strict';
  angular.module('creditCardApp.cards').service('CardRepositoryService', ['CardApiFactory', '$q', '$cacheFactory', function(CardApiFactory, $q, $cacheFactory) {
    const cache = $cacheFactory('cardCache');
    const cacheKey = 'allCards';
    this.getAllCards = () => {
      const deferred = $q.defer();
      const cached = cache.get(cacheKey);
      if (cached) {
        deferred.resolve(cached);
      } else {
        CardApiFactory.fetchCards().then(cards => {
          cache.put(cacheKey, cards);
          deferred.resolve(cards);
        }, error => {
          deferred.reject(error);
        });
      }
      return deferred.promise;
    };
    this.getCardById = (cardId) => {
      const deferred = $q.defer();
      this.getAllCards().then(cards => {
        const card = cards.find(c => c.cardId === cardId);
        if (card) {
          deferred.resolve(card);
        } else {
          deferred.reject('Card not found');
        }
      }, error => {
        deferred.reject(error);
      });
      return deferred.promise;
    };
    this.clearCache = () => {
      cache.remove(cacheKey);
    };
  }]);
})();