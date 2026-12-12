(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', ['$resource', function($resource) {
    return $resource('/api/creditcards/:id', {id: '@cardId'}, {
      query: {method: 'GET', isArray: true, cache: true}
    });
  }]);
})();