angular.module('transactionModule').directive('transactionDetail', ['TransactionService', function(TransactionService) {
  return {
    restrict: 'E',
    scope: {
      transaction: '=',
      onClose: '&'
    },
    templateUrl: 'src/app/transaction/directives/transaction-detail.template.html',
    link: function(scope) {
      scope.close = function() {
        scope.onClose();
      };
    }
  };
}]);