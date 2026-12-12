(function() {
  'use strict';
  angular.module('cardManagement.module')
    .factory('CardDataFactory', ['$http', '$q', '$cacheFactory', 'API_BASE_URL', function($http, $q, $cacheFactory, API_BASE_URL) {
      var cache = $cacheFactory('cardDataCache');
      var factory = {};
      factory.getAllCards = function() {
        var cachedData = cache.get('allCards');
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return $http.get(API_BASE_URL + '/api/cards')
          .then(function(response) {
            cache.put('allCards', response.data);
            setTimeout(function() {
              cache.remove('allCards');
            }, 300000);
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching cards:', error);
            return $q.reject(error);
          });
      };
      factory.getCardById = function(cardId) {
        return $http.get(API_BASE_URL + '/api/cards/' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card details:', error);
            return $q.reject(error);
          });
      };
      factory.getCardSpendSummary = function(cardId) {
        return $http.get(API_BASE_URL + '/api/cards/' + cardId + '/spend-summary')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching spend summary:', error);
            return $q.reject(error);
          });
      };
      return factory;
    }]);
})();