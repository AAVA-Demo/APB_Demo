(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionProcessingService', TransactionProcessingService);
  TransactionProcessingService.$inject = ['ApiGatewayService'];
  function TransactionProcessingService(ApiGatewayService) {
    this.getMonthlySpend = function() {
      return ApiGatewayService.get('/transactions/monthly')
        .then(function(data) {
          return {
            monthlySpend: data.monthlySpend || 0,
            outstandingAmount: data.outstandingAmount || 0
          };
        });
    };
  }
})();