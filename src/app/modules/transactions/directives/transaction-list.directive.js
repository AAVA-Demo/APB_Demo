(function() {
  'use strict';
  angular.module('app.transactions')
    .directive('transactionList', [function() {
      return {
        restrict: 'E',
        scope: {
          transactions: '=',
          onViewDetail: '&'
        },
        template: '<div class="transaction-list">' +
          '<table class="table table-striped table-hover">' +
          '<thead>' +
          '<tr>' +
          '<th>Date</th>' +
          '<th>Merchant</th>' +
          '<th>Card</th>' +
          '<th>Amount</th>' +
          '<th>Status</th>' +
          '<th>Action</th>' +
          '</tr>' +
          '</thead>' +
          '<tbody>' +
          '<tr ng-repeat="txn in transactions">' +
          '<td>{{txn.transactionDate | date:"MM/dd/yyyy"}}</td>' +
          '<td>{{txn.merchantName}}</td>' +
          '<td>{{txn.cardName}}</td>' +
          '<td>{{txn.amount | customCurrency}}</td>' +
          '<td><span class="label label-success">{{txn.status}}</span></td>' +
          '<td><button class="btn btn-xs btn-info" ng-click="onViewDetail({transaction: txn})">View</button></td>' +
          '</tr>' +
          '</tbody>' +
          '</table>' +
          '</div>'
      };
    }]);
})();