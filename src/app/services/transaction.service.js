(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionService', ['TransactionApiFactory', '$q', function(TransactionApiFactory, $q) {
    var self = this;
    self.getTransactions = function(startDate, endDate) {
      return TransactionApiFactory.query({start: startDate, end: endDate}).$promise;
    };
  }]);
})();