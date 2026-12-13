(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardDetailsPanel', [cardDetailsPanel]);
  function cardDetailsPanel() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="card-details-panel"><h4>Card Details</h4><div ng-if="card"><p><strong>Card Type:</strong> {{card.cardType}}</p><p><strong>Card Number:</strong> ****{{card.cardNumber.slice(-4)}}</p><p><strong>Card Holder:</strong> {{card.cardHolderName}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Available Credit:</strong> {{card.availableCredit | currency}}</p><p><strong>Outstanding Balance:</strong> {{card.outstandingBalance | currency}}</p><p><strong>Status:</strong> <span class="label" ng-class="{"label-success": card.status === "Active", "label-warning": card.status !== "Active"}">{{card.status}}</span></p><p><strong>Expiry Date:</strong> {{card.expiryDate | date:"MM/yyyy"}}</p><div ng-if="card.spendSummary"><hr><h5>Spending Summary</h5><p><strong>Current Month Spend:</strong> {{card.spendSummary.currentMonthSpend | currency}}</p><p><strong>Previous Month Spend:</strong> {{card.spendSummary.previousMonthSpend | currency}}</p><p><strong>Year to Date Spend:</strong> {{card.spendSummary.yearToDateSpend | currency}}</p><p><strong>Top Category:</strong> {{card.spendSummary.topCategory}}</p></div></div></div>'
    };
  }
})();