(function() {
  'use strict';
  angular.module('creditCard.analytics').factory('TransactionDataFactory', ['$q', '$timeout', 'API_CONFIG', 'MockDataService', function($q, $timeout, API_CONFIG, MockDataService) {
    var factory = {};
    factory.fetchTransactions = function(userId) {
      var deferred = $q.defer();
      if (API_CONFIG.mockMode) {
        $timeout(function() {
          var transactions = MockDataService.getTransactions(userId);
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