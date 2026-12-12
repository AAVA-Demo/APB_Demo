(function() {
  'use strict';
  angular.module('creditCardApp.transactions')
    .directive('transactionDetail', [function() {
      return {
        restrict: 'E',
        scope: {
          transaction: '='
        },
        template: '<div class="transaction-detail-card" ng-if="transaction">' +
                  '  <div class="row">' +
                  '    <div class="col-xs-12">' +
                  '      <h4 style="margin-top:0;">{{transaction.merchantName}}</h4>' +
                  '      <p class="text-muted">{{transaction.description}}</p>' +
                  '    </div>' +
                  '  </div>' +
                  '  <div class="row" style="margin-top:15px;">' +
                  '    <div class="col-xs-6">' +
                  '      <small class="text-muted">Amount</small><br>' +
                  '      <strong class="text-primary" style="font-size:24px;">{{transaction.amount | currency}}</strong>' +
                  '    </div>' +
                  '    <div class="col-xs-6">' +
                  '      <small class="text-muted">Date</small><br>' +
                  '      <strong>{{transaction.transactionDate | date:"MMM dd, yyyy HH:mm"}}</strong>' +
                  '    </div>' +
                  '  </div>' +
                  '  <div class="row" style="margin-top:15px;">' +
                  '    <div class="col-xs-6">' +
                  '      <small class="text-muted">Category</small><br>' +
                  '      <span class="label label-info">{{transaction.category}}</span>' +
                  '    </div>' +
                  '    <div class="col-xs-6">' +
                  '      <small class="text-muted">Status</small><br>' +
                  '      <span class="label" ng-class="{\"label-success\": transaction.status === \'Completed\', \"label-warning\": transaction.status === \'Pending\', \"label-danger\": transaction.status === \'Failed\'}">{{transaction.status}}</span>' +
                  '    </div>' +
                  '  </div>' +
                  '  <div class="row" style="margin-top:15px;">' +
                  '    <div class="col-xs-12">' +
                  '      <small class="text-muted">Transaction ID</small><br>' +
                  '      <code>{{transaction.transactionId}}</code>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();