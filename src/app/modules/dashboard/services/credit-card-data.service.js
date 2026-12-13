(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').factory('CreditCardDataService', ['$http', '$q', 'MockDataService', function($http, $q, MockDataService) {
    return {
      fetchCardSummary: function() {
        return MockDataService.getCardSummary();
      }
    };
  }]);
})();