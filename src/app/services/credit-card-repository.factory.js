(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardRepository', ['$resource', 'API_ENDPOINT', function($resource, API_ENDPOINT) {
      return $resource(API_ENDPOINT + '/cards/:id', { id: '@cardId' }, {
        getCardsByIds: {
          method: 'GET',
          isArray: true,
          params: { ids: '@ids' }
        },
        create: {
          method: 'POST'
        },
        update: {
          method: 'PUT'
        },
        delete: {
          method: 'DELETE'
        }
      });
    }]);
})();