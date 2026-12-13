(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardResource', ['$resource', 'API_ENDPOINTS', function($resource, API_ENDPOINTS) {
      return $resource(API_ENDPOINTS.cards + '/:cardId', {cardId: '@cardId'}, {
        query: {
          method: 'GET',
          isArray: true,
          params: {userId: '@userId'}
        },
        get: {
          method: 'GET'
        },
        update: {
          method: 'PUT'
        },
        delete: {
          method: 'DELETE'
        }
      });
    }]);
  CardResource.$inject = ['$resource', 'API_ENDPOINTS'];
})();