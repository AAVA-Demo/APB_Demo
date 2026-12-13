(function() {
  'use strict';
  angular.module('creditCard.management')
    .directive('transactionList', transactionList);
  transactionList.$inject = ['$filter'];
  function transactionList($filter) {
    return {
      restrict: 'E',
      scope: {
        transactions: '=',
        searchText: '='
      },
      template: '<div class="transaction-list">' +
                '  <input type="text" class="form-control" placeholder="Search transactions..." ng-model="searchText">' +
                '  <table class="table table-striped table-hover">' +
                '    <thead>' +
                '      <tr>' +
                '        <th>Date</th>' +
                '        <th>Merchant</th>' +
                '        <th>Category</th>' +
                '        <th>Amount</th>' +
                '        <th>Status</th>' +
                '      </tr>' +
                '    </thead>' +
                '    <tbody>' +
                '      <tr ng-repeat="txn in filteredTransactions track by txn.transactionId">' +
                '        <td>{{ txn.transactionDate | date:"MM/dd/yyyy" }}</td>' +
                '        <td>{{ txn.merchantName }}</td>' +
                '        <td>{{ txn.category }}</td>' +
                '        <td>{{ txn.amount | currency }}</td>' +
                '        <td>{{ txn.status }}</td>' +
                '      </tr>' +
                '    </tbody>' +
                '  </table>' +
                '</div>',
      link: function(scope) {
        scope.$watchGroup(['transactions', 'searchText'], function() {
          if (!scope.searchText) {
            scope.filteredTransactions = scope.transactions;
          } else {
            scope.filteredTransactions = $filter('filter')(scope.transactions, scope.searchText);
          }
        });
      }
    };
  }
})();