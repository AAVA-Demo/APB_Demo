(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$resource', '$cacheFactory', 'apiEndpoints', function($resource, $cacheFactory, apiEndpoints) {
      const cache = $cacheFactory('creditCardCache');
      const CardResource = $resource(apiEndpoints.cards, {}, {
        query: { method: 'GET', isArray: true, cache: cache }
      });
      return {
        getCards: function() {
          return CardResource.query().$promise;
        },
        clearCache: function() {
          cache.removeAll();
        }
      };
    }]);
})();