(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardDetails', cardDetails);
  function cardDetails() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        analysis: '='
      },
      template: '<div class="kpi-card" ng-if="card"><h3>Card Details</h3><div class="row"><div class="col-sm-6"><p><strong>Card Number:</strong> {{card.cardNumber | cardMask}}</p><p><strong>Card Holder:</strong> {{card.cardHolderName}}</p><p><strong>Card Type:</strong> {{card.cardType}}</p><p><strong>Bank:</strong> {{card.bankName}}</p></div><div class="col-sm-6"><p><strong>Credit Limit:</strong> {{card.creditLimit | currency:"₹"}}</p><p><strong>Available Credit:</strong> {{card.availableCredit | currency:"₹"}}</p><p><strong>Outstanding:</strong> {{card.outstandingAmount | currency:"₹"}}</p><p><strong>Due Date:</strong> {{card.dueDate | date:"dd MMM yyyy"}}</p></div></div><div ng-if="analysis"><hr><h4>Spending Analysis</h4><p><strong>Monthly Spend:</strong> {{analysis.monthlySpend | currency:"₹"}}</p><p><strong>Utilization:</strong> {{analysis.utilizationPercentage}}%</p><p><strong>Transactions:</strong> {{analysis.transactionCount}}</p><p><strong>Last Transaction:</strong> {{analysis.lastTransactionDate | date:"dd MMM yyyy"}}</p></div></div>'
    };
  }
})();