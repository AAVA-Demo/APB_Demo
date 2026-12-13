(function() {
  'use strict';
  angular.module('dashboard.module')
    .factory('CreditCardDataFactory', ['$resource', 'API_CONFIG', function($resource, API_CONFIG) {
      return $resource(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/:cardId', {cardId: '@cardId'}, {
        query: {method: 'GET', isArray: true, cache: true},
        get: {method: 'GET', cache: true}
      });
    }]);
})();