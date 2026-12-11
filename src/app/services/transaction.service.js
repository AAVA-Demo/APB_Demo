(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['ApiFactory', '$q', function(ApiFactory, $q) {
      var self = this;
      self.getMonthlyData = function() {
        return ApiFactory.get('/api/transactions/monthly');
      };
    }]);
})();