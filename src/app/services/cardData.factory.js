(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardDataFactory', ['$resource', function($resource) {
    return $resource('/api/cards/details/:id', {id: '@cardId'}, {
      query: {method: 'GET', isArray: true, cache: true}
    });
  }]);
})();