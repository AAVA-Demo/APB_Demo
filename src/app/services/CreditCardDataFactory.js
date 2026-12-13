(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', ['$resource', 'API_ENDPOINT', function($resource, API_ENDPOINT) {
    const CardResource = $resource(API_ENDPOINT + '/cards/:cardId', { cardId: '@cardId' }, {
      query: { method: 'GET', isArray: true, cache: true },
      get: { method: 'GET', cache: true }
    });
    return {
      fetchAllCards: function() {
        return CardResource.query().$promise;
      },
      fetchCardsByIds: function(cardIds) {
        return CardResource.query({ ids: cardIds.join(',') }).$promise;
      },
      fetchCardById: function(cardId) {
        return CardResource.get({ cardId: cardId }).$promise;
      }
    };
  }]);
})();