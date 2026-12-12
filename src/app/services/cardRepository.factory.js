(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('cardRepositoryFactory', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var factory = {};
      factory.fetchCardsByUserId = function(userId) {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.userCards + '/' + userId + '/cards')
          .then(function(response) {
            return response.data.map(function(card) {
              return new Card({
                cardId: card.id,
                cardNumber: card.maskedNumber,
                cardType: card.type,
                cardName: card.name,
                creditLimit: card.limit,
                currentBalance: card.balance,
                availableCredit: card.limit - card.balance,
                monthlySpend: card.monthlySpend || 0
              });
            });
          })
          .catch(function(error) {
            console.error('Error fetching user cards:', error);
            return $q.reject(error);
          });
      };
      return factory;
    }]);
})();