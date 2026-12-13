(function() {
  'use strict';
  angular.module('transactionManagement.module').directive('transactionList', [function() {
    return {
      restrict: 'E',
      scope: { transactions: '=', onView: '&' },
      template: '<div class="transaction-table"><table class="table table-striped"><thead><tr><th>Date</th><th>Merchant</th><th>Amount</th><th>Card</th><th>Category</th><th>Status</th><th>Action</th></tr></thead><tbody><tr ng-repeat="txn in transactions"><td>{{txn.transactionDate | date:"short"}}</td><td>{{txn.merchantName}}</td><td>${{txn.amount | number:2}}</td><td>{{txn.cardNumber}}</td><td>{{txn.category}}</td><td>{{txn.status}}</td><td><button class="btn btn-sm btn-primary" ng-click="onView({txnId: txn.transactionId})">View</button></td></tr></tbody></table></div>'
    };
  }]);
})();