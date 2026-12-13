(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('transactionList', [function() {
      return {
        restrict: 'E',
        scope: {
          transactions: '='
        },
        template: '<div class="transaction-list">' +
                  '  <div class="transaction-item" ng-repeat="transaction in transactions | limitTo:displayLimit track by transaction.transactionId">' +
                  '    <div class="row">' +
                  '      <div class="col-xs-8">' +
                  '        <strong class="merchant">{{transaction.merchantName}}</strong>' +
                  '        <p style="margin: 5px 0;"><small>{{transaction.description}}</small></p>' +
                  '        <span class="category">{{transaction.category}}</span>' +
                  '      </div>' +
                  '      <div class="col-xs-4 text-right">' +
                  '        <div class="amount">{{transaction.amount | currency}}</div>' +
                  '        <small>{{transaction.transactionDate | date:"MMM dd, yyyy"}}</small>' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '  <div class="text-center" style="margin-top: 20px;" ng-if="transactions.length > displayLimit">' +
                  '    <button class="btn btn-default" ng-click="loadMore()">Load More</button>' +
                  '  </div>' +
                  '  <div ng-if="transactions.length === 0" class="text-center" style="padding: 40px;">' +
                  '    <p>No transactions found.</p>' +
                  '  </div>' +
                  '</div>',
        link: function(scope) {
          scope.displayLimit = 10;
          scope.loadMore = function() {
            scope.displayLimit += 10;
          };
        }
      };
    }]);
})();