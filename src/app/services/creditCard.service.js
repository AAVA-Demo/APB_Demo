(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      const self = this;
      const cache = $cacheFactory('creditCardCache');
      self.getAllCards = function() {
        const cachedData = cache.get('allCards');
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return $http.get('/api/creditcards')
          .then(function(response) {
            cache.put('allCards', response.data);
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.getCardById = function(cardId) {
        return $http.get('/api/creditcards/' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.clearCache = function() {
        cache.removeAll();
      };
    }]);
})();