(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .factory('CardService', ['$q', 'ApiService', function($q, ApiService) {
      function getAllCards() {
        return ApiService.get('/api/cards')
          .then(function(response) {
            var cards = response.data;
            var spendPromises = cards.map(function(card) {
              return ApiService.get('/api/transactions/card/' + card.cardId + '/summary')
                .then(function(spendResponse) {
                  card.monthlySpend = spendResponse.data.monthlySpend;
                  return card;
                });
            });
            return $q.all(spendPromises);
          });
      }
      
      return {
        getAllCards: getAllCards
      };
    }]);
})();