(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('transactionList', [function() {
      return {
        restrict: 'E',
        scope: {
          transactions: '<',
          category: '<'
        },
        template: '<div class="transaction-list">' +
                  '<h3>Transactions - {{category}}</h3>' +
                  '<div ng-if="transactions.length === 0" style="text-align: center; padding: 20px; color: #7f8c8d;">' +
                  'No transactions found' +
                  '</div>' +
                  '<div ng-repeat="txn in transactions" class="transaction-item">' +
                  '<div style="display: flex; justify-content: space-between; align-items: center;">' +
                  '<div>' +
                  '<div style="font-weight: bold;">{{txn.merchantName}}</div>' +
                  '<div style="font-size: 12px; color: #7f8c8d;">{{txn.transactionDate | date:"medium"}}</div>' +
                  '<div style="font-size: 12px;">{{txn.description}}</div>' +
                  '</div>' +
                  '<div style="text-align: right;">' +
                  '<div style="font-size: 18px; font-weight: bold;">{{txn.amount | currency:"₹":0}}</div>' +
                  '<div style="font-size: 11px; color: #7f8c8d;">{{txn.cardId}}</div>' +
                  '</div>' +
                  '</div>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
        }
      };
    }]);
})();