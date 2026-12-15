(function() {
  'use strict';
  angular.module('cardManagement').factory('CardRepositoryFactory', ['$http', '$q', 'CardRepositoryFactory', function($http, $q, CardRepositoryFactory) {
    return CardRepositoryFactory;
  }]);
})();