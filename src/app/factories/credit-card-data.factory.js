(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', CreditCardDataFactory);
  CreditCardDataFactory.$inject = ['$http', '$q', '$cacheFactory'];
  function CreditCardDataFactory($http, $q, $cacheFactory) {
    var cache = $cacheFactory('creditCardCache');
    var API_BASE = '/api';
    return {
      getCards: function() {
        var cached = cache.get('cards');
        if (cached) {
          return $q.resolve(cached);
        }
        return $http.get(API_BASE + '/creditcards')
          .then(function(response) {
            cache.put('cards', response.data);
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching credit cards:', error);
            return $q.reject(error);
          });
      },
      clearCache: function() {
        cache.removeAll();
      }
    };
  }
})();