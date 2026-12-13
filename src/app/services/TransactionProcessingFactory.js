(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionProcessingFactory', ['$http', '$q', function($http, $q) {
      return {
        fetchMonthlySpend: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(45230);
          }, 300);
          return deferred.promise;
        }
      };
    }]);
})();