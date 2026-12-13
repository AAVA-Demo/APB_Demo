(function() {
  'use strict';
  angular.module('creditCard.management')
    .factory('CardApiFactory', CardApiFactory);
  CardApiFactory.$inject = ['$q', 'MockDataService'];
  function CardApiFactory($q, MockDataService) {
    return {
      fetchUserCards: function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(MockDataService.getCreditCards());
        }, 200);
        return deferred.promise;
      },
      fetchCardById: function(cardId) {
        var deferred = $q.defer();
        setTimeout(function() {
          var cards = MockDataService.getCreditCards();
          var card = cards.find(function(c) { return c.cardId === cardId; });
          if (card) {
            deferred.resolve(card);
          } else {
            deferred.reject('Card not found');
          }
        }, 200);
        return deferred.promise;
      }
    };
  }
})();