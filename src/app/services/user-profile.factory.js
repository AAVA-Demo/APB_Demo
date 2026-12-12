(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('UserProfileFactory', ['$resource', 'API_ENDPOINT', function($resource, API_ENDPOINT) {
      return $resource(API_ENDPOINT + '/users/:userId/cards', { userId: '@userId' }, {
        getLinkedCards: {
          method: 'GET',
          isArray: true
        },
        linkCard: {
          method: 'POST'
        },
        unlinkCard: {
          method: 'DELETE',
          url: API_ENDPOINT + '/users/:userId/cards/:cardId'
        }
      });
    }]);
})();