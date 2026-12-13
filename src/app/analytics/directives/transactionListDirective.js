(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('transactionList', [function() {
      return {
        restrict: 'E',
        scope: {
          transactions: '='
        },
        template: '<div class="transaction-list">' +
                  '<table class="table table-striped table-hover">' +
                  '<thead>' +
                  '<tr>' +
                  '<th>Date</th>' +
                  '<th>Merchant</th>' +
                  '<th>Category</th>' +
                  '<th>Amount</th>' +
                  '</tr>' +
                  '</thead>' +
                  '<tbody>' +
                  '<tr ng-repeat="txn in transactions | orderBy:\"-date\" | limitTo:10">' +
                  '<td>{{txn.date | date:"dd MMM yyyy"}}</td>' +
                  '<td>{{txn.merchant}}</td>' +
                  '<td><span class="label label-info">{{txn.category}}</span></td>' +
                  '<td>{{txn.amount | currency:"₹":0}}</td>' +
                  '</tr>' +
                  '</tbody>' +
                  '</table>' +
                  '</div>'
      };
    }]);
})();