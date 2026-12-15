(function() {
  'use strict';
  angular.module('cardManagement').directive('cardDetailsModal', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onClose: '&'
      },
      template: '<div class="modal fade" id="cardDetailsModal" tabindex="-1" role="dialog"><div class="modal-dialog" role="document"><div class="modal-content"><div class="modal-header"><button type="button" class="close" ng-click="onClose()">&times;</button><h4 class="modal-title">Card Details</h4></div><div class="modal-body" ng-if="card"><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Card Holder:</strong> {{card.cardHolderName}}</p><p><strong>Card Type:</strong> {{card.cardType}}</p><p><strong>Bank:</strong> {{card.bankName}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Current Balance:</strong> {{card.currentBalance | currency}}</p><p><strong>Available Credit:</strong> {{card.availableCredit | currency}}</p><p><strong>Outstanding Amount:</strong> {{card.outstandingAmount | currency}}</p><p><strong>Status:</strong> {{card.status}}</p><p><strong>Expiry Date:</strong> {{card.expiryDate}}</p><p><strong>Last Used:</strong> {{card.lastUsedDate | date:"medium"}}</p><div ng-if="card.spendSummary"><h5>Spend Summary</h5><p><strong>Monthly Spend:</strong> {{card.spendSummary.monthlySpend | currency}}</p><p><strong>Total Transactions:</strong> {{card.spendSummary.totalTransactions}}</p><p><strong>Average Transaction:</strong> {{card.spendSummary.averageTransactionAmount | currency}}</p><p><strong>Last Transaction:</strong> {{card.spendSummary.lastTransactionDate | date:"medium"}}</p></div></div><div class="modal-footer"><button type="button" class="btn btn-default" ng-click="onClose()">Close</button></div></div></div></div>'
    };
  }]);
})();