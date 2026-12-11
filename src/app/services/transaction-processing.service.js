(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionProcessingService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      return {
        getMonthlySpend: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve({monthlySpend: 42500});
          }, 300);
          return deferred.promise;
        }
      };
    }]);
})();