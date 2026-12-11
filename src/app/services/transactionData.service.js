(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['ApiFactory', '$q', function(ApiFactory, $q) {
      var self = this;
      self.getTransactions = function(months) {
        return ApiFactory.get('/api/transactions?months=' + (months || 12));
      };
    }]);
})();