(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$resource', 'API_ENDPOINT', function($resource, API_ENDPOINT) {
      return $resource(API_ENDPOINT + '/creditcards/:id', { id: '@cardId' }, {
        getAllCards: {
          method: 'GET',
          isArray: true
        },
        getCard: {
          method: 'GET'
        },
        update: {
          method: 'PUT'
        }
      });
    }]);
})();