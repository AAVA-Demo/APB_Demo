(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement').factory('CardDataService', ['$http', '$q', 'MockDataService', function($http, $q, MockDataService) {
    return {
      fetchAllCards: function() {
        return MockDataService.getCards();
      }
    };
  }]);
})();