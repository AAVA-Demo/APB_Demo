(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionApiFactory', ['$resource', function($resource) {
    return $resource('/api/transactions', {}, {
      query: {method: 'GET', isArray: true}
    });
  }]);
})();