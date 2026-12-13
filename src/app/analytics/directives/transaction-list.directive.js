(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('transactionList', [function() {
      return {
        restrict: 'E',
        scope: {
          transactions: '<'
        },
        template: '<div>' +
                  '<table class="table table-striped">' +
                  '<thead>' +
                  '<tr>' +
                  '<th>Date</th>' +
                  '<th>Merchant</th>' +
                  '<th>Category</th>' +
                  '<th>Amount</th>' +
                  '</tr>' +
                  '</thead>' +
                  '<tbody>' +
                  '<tr ng-repeat="txn in transactions | limitTo:50" class="transaction-row">' +
                  '<td>{{ txn.date | date:"short" }}</td>' +
                  '<td>{{ txn.merchant }}</td>' +
                  '<td><span class="category-badge">{{ txn.category }}</span></td>' +
                  '<td>{{ txn.amount | currency }}</td>' +
                  '</tr>' +
                  '</tbody>' +
                  '</table>' +
                  '<p ng-if="transactions.length === 0">No transactions found.</p>' +
                  '</div>'
      };
    }]);
})();