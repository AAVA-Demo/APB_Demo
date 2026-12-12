(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardApiFactory', ['$resource', function($resource) {
    return $resource('/api/creditcards/:id', {id: '@cardId'}, {
      query: {method: 'GET', isArray: true},
      get: {method: 'GET'}
    });
  }]);
})();