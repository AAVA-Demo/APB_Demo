(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardDataService', ['CreditCardAPIFactory', '$q', '$cacheFactory', function(CreditCardAPIFactory, $q, $cacheFactory) {
      const self = this;
      const cache = $cacheFactory('creditCardCache');
      const CACHE_KEY = 'allCards';
      self.getAllCards = function() {
        const cached = cache.get(CACHE_KEY);
        if (cached) {
          return $q.resolve(cached);
        }
        return CreditCardAPIFactory.fetchCards().then(function(cards) {
          cache.put(CACHE_KEY, cards);
          return cards;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
      self.clearCache = function() {
        cache.removeAll();
      };
    }]);
})();