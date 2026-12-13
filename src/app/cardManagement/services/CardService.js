(function() {
  'use strict';
  angular.module('cardManagement.module')
    .factory('CardService', CardService);
  CardService.$inject = ['$http', '$q'];
  function CardService($http, $q) {
    var cache = {};
    var service = {
      getAllCards: getAllCards,
      getCardDetails: getCardDetails
    };
    return service;
    function getAllCards() {
      if (cache.allCards) {
        return $q.resolve(cache.allCards);
      }
      return $http.get('/api/cards')
        .then(function(response) {
          cache.allCards = response.data;
          return response.data;
        })
        .catch(function(error) {
          console.error('API error:', error);
          return $q.reject(error);
        });
    }
    function getCardDetails(cardId) {
      if (cache['card_' + cardId]) {
        return $q.resolve(cache['card_' + cardId]);
      }
      return $http.get('/api/cards/' + cardId)
        .then(function(response) {
          cache['card_' + cardId] = response.data;
          return response.data;
        })
        .catch(function(error) {
          console.error('API error:', error);
          return $q.reject(error);
        });
    }
  }
})();