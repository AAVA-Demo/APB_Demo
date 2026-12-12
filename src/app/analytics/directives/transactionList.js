(function() {
  'use strict';
  angular.module('creditCard.analytics').directive('transactionList', ['TransactionService', function(TransactionService) {
    return {
      restrict: 'E',
      scope: {
        transactions: '='
      },
      template: '<div class="transaction-list"><h4>Recent Transactions</h4><table class="table table-striped"><thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Amount</th></tr></thead><tbody><tr ng-repeat="txn in transactions | limitTo:20"><td>{{txn.date | date:"short"}}</td><td>{{txn.merchant}}</td><td>{{txn.category}}</td><td>{{txn.amount | currency}}</td></tr></tbody></table></div>'
    };
  }]);
})();