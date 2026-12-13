(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardService', ['$http', '$q', '$cacheFactory', CardService]);
  function CardService($http, $q, $cacheFactory) {
    var cache = $cacheFactory('cardCache');
    var service = {
      getAllCards: getAllCards,
      getCardDetails: getCardDetails
    };
    return service;
    function getAllCards() {
      var cached = cache.get('allCards');
      if (cached) {
        return $q.resolve(cached);
      }
      return $http.get('/api/cards')
        .then(function(response) {
          cache.put('allCards', response.data);
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching cards:', error);
          return $q.reject(error);
        });
    }
    function getCardDetails(cardId) {
      var cacheKey = 'card_' + cardId;
      var cached = cache.get(cacheKey);
      if (cached) {
        return $q.resolve(cached);
      }
      return $http.get('/api/cards/' + cardId)
        .then(function(response) {
          cache.put(cacheKey, response.data);
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching card details:', error);
          return $q.reject(error);
        });
    }
  }
})();