(function() {
  'use strict';
  angular.module('creditCardApp').service('CreditCardService', ['$http', '$q', function($http, $q) {
    const self = this;
    self.getCardMetadata = function(cardIds) {
      return $http.get('/api/cards').then(function(response) {
        const allCards = response.data;
        if (cardIds && cardIds.length > 0) {
          return allCards.filter(card => cardIds.includes(card.id));
        }
        return allCards;
      }).catch(function(error) {
        console.error('Error fetching card metadata:', error);
        return $q.reject(error);
      });
    };
  }]);
})();