(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardDataFactory', CardDataFactory);
  CardDataFactory.$inject = ['$http', '$q'];
  function CardDataFactory($http, $q) {
    var cache = {};
    var factory = {
      getAllCards: getAllCards,
      getCardById: getCardById,
      refreshCards: refreshCards
    };
    return factory;
    function getAllCards() {
      if (cache.cards && cache.timestamp && (Date.now() - cache.timestamp < 60000)) {
        return $q.resolve(cache.cards);
      }
      return $http.get('/api/cards')
        .then(function(response) {
          cache.cards = response.data;
          cache.timestamp = Date.now();
          return response.data;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    }
    function getCardById(cardId) {
      return $http.get('/api/cards/' + cardId)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    }
    function refreshCards() {
      cache = {};
      return getAllCards();
    }
  }
})();