(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionFactory', ['$http', '$q', 'ApiGatewayService', 'CreditCardFactory', function($http, $q, ApiGatewayService, CreditCardFactory) {
    return {
      getTransactions: function() {
        return CreditCardFactory.getAllTransactions();
      }
    };
  }]);
})();