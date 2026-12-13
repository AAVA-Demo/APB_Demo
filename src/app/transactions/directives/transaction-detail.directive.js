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
        template: '<div class="modal" style="display: block; background: rgba(0,0,0,0.5);">' +
                  '  <div class="modal-dialog">' +
                  '    <div class="modal-content">' +
                  '      <div class="modal-header">' +
                  '        <button type="button" class="close" ng-click="close()">&times;</button>' +
                  '        <h4 class="modal-title">Transaction Details</h4>' +
                  '      </div>' +
                  '      <div class="modal-body">' +
                  '        <table class="table table-bordered">' +
                  '          <tr><th>Transaction ID</th><td>{{ transaction.transactionId }}</td></tr>' +
                  '          <tr><th>Merchant Name</th><td>{{ transaction.merchantName }}</td></tr>' +
                  '          <tr><th>Amount</th><td>{{ transaction.amount | currency:"₹":0 }}</td></tr>' +
                  '          <tr><th>Currency</th><td>{{ transaction.currency }}</td></tr>' +
                  '          <tr><th>Transaction Date</th><td>{{ transaction.transactionDate | date:\'dd MMM yyyy, hh:mm a\' }}</td></tr>' +
                  '          <tr><th>Category</th><td><span class="badge badge-info">{{ transaction.category }}</span></td></tr>' +
                  '          <tr><th>Status</th><td><span class="badge badge-success">{{ transaction.status }}</span></td></tr>' +
                  '          <tr><th>Description</th><td>{{ transaction.description }}</td></tr>' +
                  '          <tr><th>Card ID</th><td>{{ transaction.cardId }}</td></tr>' +
                  '        </table>' +
                  '      </div>' +
                  '      <div class="modal-footer">' +
                  '        <button type="button" class="btn btn-default" ng-click="close()">Close</button>' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope) {
          scope.close = function() {
            scope.onClose();
          };
        }
      };
    }]);
})();