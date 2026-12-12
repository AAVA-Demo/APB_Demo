(function() {
  'use strict';
  angular.module('transactionManagement').directive('transactionList', transactionList);
  function transactionList() {
    return {
      restrict: 'E',
      scope: {
        transactions: '=',
        sortBy: '=',
        sortReverse: '=',
        onSort: '&'
      },
      template: '<table class="transaction-table"><thead><tr><th ng-click="onSort({field: \'transactionDate\'})">Date</th><th ng-click="onSort({field: \'cardName\'})">Card</th><th ng-click="onSort({field: \'amount\'})">Amount</th><th>Category</th><th>Description</th></tr></thead><tbody><tr ng-repeat="t in transactions | orderBy:sortBy:sortReverse track by t.transactionId"><td>{{t.transactionDate | date:\'short\'}}</td><td>{{t.cardName}}</td><td>${{t.amount | number:2}}</td><td>{{t.category}}</td><td>{{t.description}}</td></tr></tbody></table>'
    };
  }
})();