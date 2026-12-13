(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var self = this;
      self.getCurrentMonthSummary = function() {
        var deferred = $q.defer();
        setTimeout(function() {
          var mockSummary = {
            currentMonthSpend: 45000,
            totalOutstanding: 40000
          };
          deferred.resolve(mockSummary);
        }, 300);
        return deferred.promise;
      };
    }]);
})();