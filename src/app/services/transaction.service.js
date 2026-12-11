(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['ApiFactory', '$q', function(ApiFactory, $q) {
      this.getMonthlySpend = function() {
        const deferred = $q.defer();
        ApiFactory.get('/transactions/monthly').then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();