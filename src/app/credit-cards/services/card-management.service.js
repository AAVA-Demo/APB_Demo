(function() {
  'use strict';
  angular.module('app.creditCards')
    .service('CardManagementService', ['CreditCardDataService', 'AuthService', '$q', '$cacheFactory', function(CreditCardDataService, AuthService, $q, $cacheFactory) {
      var self = this;
      var cache = $cacheFactory('cardCache');
      self.getAllCards = function() {
        var cachedCards = cache.get('allCards');
        if (cachedCards) {
          return $q.resolve(cachedCards);
        }
        return AuthService.validateSession().then(function() {
          return CreditCardDataService.fetchCards();
        }).then(function(response) {
          cache.put('allCards', response.cards);
          return response.cards;
        });
      };
      self.getCardById = function(cardId) {
        return AuthService.validateSession().then(function() {
          return CreditCardDataService.getCardById(cardId);
        });
      };
      self.clearCache = function() {
        cache.removeAll();
      };
    }]);
})();