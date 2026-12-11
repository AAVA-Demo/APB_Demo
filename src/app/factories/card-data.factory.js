(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardDataFactory', CardDataFactory);
  CardDataFactory.$inject = ['$http', '$q', '$cacheFactory'];
  function CardDataFactory($http, $q, $cacheFactory) {
    var API_BASE = '/api';
    var cardCache = $cacheFactory('cardCache');
    var factory = {
      fetchAllCards: fetchAllCards,
      getCardById: getCardById
    };
    return factory;
    function fetchAllCards() {
      var cached = cardCache.get('allCards');
      if (cached) return $q.resolve(cached);
      var deferred = $q.defer();
      $http.get(API_BASE + '/cards').then(function(response) {
        var cards = response.data || [];
        cardCache.put('allCards', cards);
        angular.forEach(cards, function(card) {
          cardCache.put('card_' + card.cardId, card);
        });
        deferred.resolve(cards);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    }
    function getCardById(cardId) {
      var cached = cardCache.get('card_' + cardId);
      if (cached) return $q.resolve(cached);
      var deferred = $q.defer();
      $http.get(API_BASE + '/cards/' + cardId).then(function(response) {
        var card = response.data;
        cardCache.put('card_' + cardId, card);
        deferred.resolve(card);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    }
  }
})();