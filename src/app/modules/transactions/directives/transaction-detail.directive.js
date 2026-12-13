(function() {
  'use strict';
  angular.module('app.transactions')
    .directive('transactionDetail', [function() {
      return {
        restrict: 'E',
        scope: {
          transaction: '=',
          onClose: '&'
        },
        template: '<div class="transaction-detail-modal" ng-if="transaction">' +
          '<div class="modal-backdrop"></div>' +
          '<div class="modal-content">' +
          '<div class="modal-header">' +
          '<h3>Transaction Details</h3>' +
          '<button class="close" ng-click="onClose()">&times;</button>' +
          '</div>' +
          '<div class="modal-body">' +
          '<div class="detail-row"><strong>Transaction ID:</strong> {{transaction.transactionId}}</div>' +
          '<div class="detail-row"><strong>Merchant:</strong> {{transaction.merchantName}}</div>' +
          '<div class="detail-row"><strong>Card:</strong> {{transaction.cardName}}</div>' +
          '<div class="detail-row"><strong>Amount:</strong> {{transaction.amount | customCurrency}}</div>' +
          '<div class="detail-row"><strong>Date:</strong> {{transaction.transactionDate | date:"MM/dd/yyyy HH:mm"}}</div>' +
          '<div class="detail-row"><strong>Type:</strong> {{transaction.transactionType}}</div>' +
          '<div class="detail-row"><strong>Status:</strong> {{transaction.status}}</div>' +
          '<div class="detail-row"><strong>Description:</strong> {{transaction.description}}</div>' +
          '</div>' +
          '</div>' +
          '</div>'
      };
    }]);
})();