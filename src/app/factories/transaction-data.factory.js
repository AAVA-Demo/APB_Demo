(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', TransactionDataFactory);
  TransactionDataFactory.$inject = ['ApiGatewayService'];
  function TransactionDataFactory(ApiGatewayService) {
    return {
      getTransactions: function(period) {
        return ApiGatewayService.get('/transactions?period=' + period)
          .then(function(data) {
            return data.map(function(t) {
              return {
                transactionId: t.transactionId,
                cardId: t.cardId,
                amount: t.amount || 0,
                category: t.category || 'Miscellaneous',
                merchant: t.merchant || '',
                transactionDate: new Date(t.transactionDate),
                description: t.description || ''
              };
            });
          });
      }
    };
  }
})();