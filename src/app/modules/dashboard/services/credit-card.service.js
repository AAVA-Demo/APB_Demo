(function() {
  'use strict';
  angular.module('creditCard.dashboard').factory('CreditCardService', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
    var service = {
      getCardSummaries: getCardSummaries
    };
    return service;
    function getCardSummaries() {
      var mockData = [
        { cardId: 'card-001', creditLimit: 10000, currentBalance: 3500, availableCredit: 6500 },
        { cardId: 'card-002', creditLimit: 15000, currentBalance: 8000, availableCredit: 7000 },
        { cardId: 'card-003', creditLimit: 5000, currentBalance: 1200, availableCredit: 3800 }
      ];
      return $q.resolve(mockData);
    }
  }]);
})();