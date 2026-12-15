(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('categoryDrilldown', [function() {
      return {
        restrict: 'E',
        scope: {
          category: '=',
          onClose: '&'
        },
        template: '<div ng-if="category" class="card-summary">' +
          '<h4>{{category.categoryName}} - Transactions</h4>' +
          '<button class="btn btn-sm btn-default" ng-click="onClose()">Close</button>' +
          '<div class="transaction-list" style="margin-top:15px;">' +
          '<table class="table table-striped">' +
          '<thead><tr><th>Date</th><th>Merchant</th><th>Amount</th><th>Card</th></tr></thead>' +
          '<tbody>' +
          '<tr ng-repeat="txn in category.transactions track by txn.transactionId">' +
          '<td>{{txn.date | date:"MMM dd, yyyy"}}</td>' +
          '<td>{{txn.merchant}}</td>' +
          '<td>${{txn.amount | number:2}}</td>' +
          '<td>{{txn.cardId}}</td>' +
          '</tr>' +
          '</tbody>' +
          '</table>' +
          '</div>' +
          '</div>'
      };
    }]);
})();