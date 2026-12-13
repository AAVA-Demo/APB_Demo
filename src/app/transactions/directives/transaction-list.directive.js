(function() {
  'use strict';
  angular.module('app.transactions')
    .directive('transactionList', ['TransactionService', function(TransactionService) {
      return {
        restrict: 'E',
        scope: {
          transactions: '=',
          onSelect: '&'
        },
        template: '<div class="transaction-list">' +
                  '  <h4>Transactions ({{ transactions.length }})</h4>' +
                  '  <div ng-if="transactions.length === 0" class="text-muted">No transactions found</div>' +
                  '  <div class="transaction-item" ng-repeat="transaction in transactions | orderBy:\'transactionDate\':true" ng-click="selectTransaction(transaction)">' +
                  '    <div class="row">' +
                  '      <div class="col-md-6">' +
                  '        <strong>{{ transaction.merchantName }}</strong><br>' +
                  '        <small class="text-muted">{{ transaction.transactionDate | date:\'dd MMM yyyy\' }}</small>' +
                  '      </div>' +
                  '      <div class="col-md-3">' +
                  '        <span class="badge badge-info">{{ transaction.category }}</span>' +
                  '      </div>' +
                  '      <div class="col-md-3 text-right">' +
                  '        <strong>{{ transaction.amount | currency:"₹":0 }}</strong>' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope) {
          scope.selectTransaction = function(transaction) {
            scope.onSelect({ transaction: transaction });
          };
        }
      };
    }]);
})();