(function() {
  'use strict';
  angular.module('transactions.module').directive('transactionList', [function() {
    return {
      restrict: 'E',
      scope: {
        transactions: '='
      },
      template: '<div class="table-responsive"><table class="table table-striped table-hover"><thead><tr><th>Date</th><th>Merchant</th><th>Card</th><th>Amount</th><th>Type</th><th>Status</th></tr></thead><tbody><tr ng-repeat="txn in transactions"><td>{{txn.transactionDate | date:"short"}}</td><td>{{txn.merchantName}}</td><td>{{txn.cardNumber}}</td><td>{{txn.amount | currency}}</td><td>{{txn.transactionType}}</td><td><span class="label" ng-class="{"label-success": txn.status === "Completed", "label-warning": txn.status === "Pending", "label-danger": txn.status === "Failed"}">{{txn.status}}</span></td></tr></tbody></table></div>'
    };
  }]);
})();