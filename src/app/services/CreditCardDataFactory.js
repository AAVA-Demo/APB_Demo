(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', ['$resource', function($resource) {
    return $resource('/api/cards/:id', {id: '@cardId'}, {
      getCards: {
        method: 'GET',
        isArray: true,
        cache: true
      },
      getCard: {
        method: 'GET',
        cache: true
      }
    });
  }]);
})();