(function() {
  'use strict';
  angular.module('creditCardApp').service('CreditCardDataService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
    var cache = $cacheFactory('cardDataCache');
    var baseUrl = '/api/cards';
    this.getAllCardSummaries = function() {
      var cached = cache.get('summaries');
      if (cached) return $q.resolve(cached);
      return $http.get(baseUrl + '/summary').then(function(response) {
        cache.put('summaries', response.data);
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    this.getCardById = function(cardId) {
      return $http.get(baseUrl + '/' + cardId).then(function(response) {
        return response.data;
      });
    };
    this.getAllCards = function() {
      var cached = cache.get('allCards');
      if (cached) return $q.resolve(cached);
      return $http.get(baseUrl).then(function(response) {
        cache.put('allCards', response.data);
        return response.data;
      });
    };
    this.clearCache = function() {
      cache.removeAll();
    };
  }]);
})();