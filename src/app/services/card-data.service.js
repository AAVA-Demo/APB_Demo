(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('CardDataService', ['$http', '$q', '$cacheFactory', 'AuthenticationService', function($http, $q, $cacheFactory, AuthenticationService) {
      var vm = this;
      var cardCache = $cacheFactory('cardCache');
      vm.cacheCards = function(cards) {
        cards.forEach(function(card) {
          cardCache.put(card.cardId, card);
        });
      };
      vm.getCardById = function(cardId) {
        var deferred = $q.defer();
        var cachedCard = cardCache.get(cardId);
        if (cachedCard) {
          deferred.resolve(cachedCard);
        } else {
          var token = AuthenticationService.getToken();
          $http.get('/api/cards/' + cardId, {
            headers: {'Authorization': 'Bearer ' + token}
          })
          .then(function(response) {
            cardCache.put(cardId, response.data);
            deferred.resolve(response.data);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        }
        return deferred.promise;
      };
      vm.clearCache = function() {
        cardCache.removeAll();
      };
    }]);
})();