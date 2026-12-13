(function() {
  'use strict';
  angular.module('creditCard.cardManagement').factory('TransactionFactory', ['$q', '$timeout', 'API_CONFIG', 'MockDataService', function($q, $timeout, API_CONFIG, MockDataService) {
    var factory = {};
    factory.fetchCardTransactions = function(cardId) {
      var deferred = $q.defer();
      if (API_CONFIG.mockMode) {
        $timeout(function() {
          var transactions = MockDataService.getTransactions(null, cardId);
          deferred.resolve(transactions);
        }, 500);
      } else {
        deferred.reject('Real API not implemented');
      }
      return deferred.promise;
    };
    return factory;
  }]);
})();