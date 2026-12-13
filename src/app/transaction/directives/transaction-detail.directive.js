(function() {
  'use strict';
  angular.module('transactionModule').directive('transactionDetail', ['TransactionService', function(TransactionService) {
    return {
      restrict: 'E',
      scope: {
        transactionId: '='
      },
      template: '<div class="transaction-detail-card" ng-if="transaction"><h4>Transaction Details</h4><p><strong>ID:</strong> {{transaction.transactionId}}</p><p><strong>Card:</strong> {{transaction.cardName}}</p><p><strong>Date:</strong> {{transaction.date | date:"short"}}</p><p><strong>Merchant:</strong> {{transaction.merchant}}</p><p><strong>Amount:</strong> {{transaction.amount | currency}}</p><p><strong>Category:</strong> {{transaction.category}}</p><p><strong>Status:</strong> <span ng-class="{\"status-posted\": transaction.status === \"posted\", \"status-pending\": transaction.status === \"pending\"}">{{transaction.status}}</span></p></div>',
      link: function(scope, element, attrs) {
        if (scope.transactionId) {
          TransactionService.getTransactionById(scope.transactionId).then(function(data) {
            scope.transaction = data;
          });
        }
      }
    };
  }]);
})();