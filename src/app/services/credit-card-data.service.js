(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardDataService', ['$http', '$q', '$cacheFactory', 'API_CONFIG', function($http, $q, $cacheFactory, API_CONFIG) {
      const self = this;
      const cache = $cacheFactory('creditCardCache');
      self.getAllCards = function(skipCache) {
        const cacheKey = 'allCards';
        if (!skipCache) {
          const cached = cache.get(cacheKey);
          if (cached) {
            return $q.resolve(cached);
          }
        }
        return $http.get(API_CONFIG.baseUrl + '/cards', { timeout: API_CONFIG.timeout })
          .then(function(response) {
            cache.put(cacheKey, response.data);
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.getCardById = function(cardId) {
        return $http.get(API_CONFIG.baseUrl + '/cards/' + cardId)
          .then(function(response) {
            return response.data;
          });
      };
      self.getTransactionsByCard = function(cardId, dateRange) {
        const params = { cardId: cardId };
        if (dateRange) {
          params.from = dateRange.from;
          params.to = dateRange.to;
        }
        return $http.get(API_CONFIG.baseUrl + '/transactions', { params: params })
          .then(function(response) {
            return response.data;
          });
      };
    }]);
})();