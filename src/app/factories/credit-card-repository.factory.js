(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardRepository', ['$http', '$cacheFactory', 'API_CONFIG', 'CreditCardModel', CreditCardRepository]);
  function CreditCardRepository($http, $cacheFactory, API_CONFIG, CreditCardModel) {
    var cache = $cacheFactory('creditCardCache');
    var factory = {};
    factory.getUserCards = function(userId) {
      var cacheKey = 'userCards_' + userId;
      var cachedData = cache.get(cacheKey);
      if (cachedData) {
        return Promise.resolve(cachedData);
      }
      var url = API_CONFIG.baseUrl + API_CONFIG.endpoints.userCards.replace(':userId', userId || 'current');
      return $http.get(url).then(function(response) {
        var cards = [];
        angular.forEach(response.data, function(cardData) {
          cards.push(new CreditCardModel(cardData));
        });
        cache.put(cacheKey, cards);
        return cards;
      }).catch(function(error) {
        console.error('Error fetching user cards:', error);
        return [];
      });
    };
    factory.clearCache = function() {
      cache.removeAll();
    };
    return factory;
  }
})();