(function() {
  'use strict';
  angular.module('transactionModule').directive('transactionList', ['TransactionManagementService', function(TransactionManagementService) {
    return {
      restrict: 'E',
      scope: {
        transactions: '=',
        onSelect: '&'
      },
      templateUrl: 'src/app/modules/transaction/views/transaction-list-directive.html',
      link: function(scope) {
        scope.selectTransaction = function(transaction) {
          if (scope.onSelect) {
            scope.onSelect({ transaction: transaction });
          }
        };
      }
    };
  }]);
})();