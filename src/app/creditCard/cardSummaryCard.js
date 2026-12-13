(function() {
  'use strict';
  angular.module('creditCardModule').directive('cardSummaryCard', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="card-summary">' +
                '  <div class="card-type">{{card.cardType}}</div>' +
                '  <div class="card-number">{{card.cardNumber}}</div>' +
                '  <div class="card-detail">' +
                '    <span class="label">Credit Limit:</span>' +
                '    <span class="value">₹{{card.creditLimit | number:0}}</span>' +
                '  </div>' +
                '  <div class="card-detail">' +
                '    <span class="label">Outstanding Balance:</span>' +
                '    <span class="value">₹{{card.currentBalance | number:0}}</span>' +
                '  </div>' +
                '  <div class="card-detail">' +
                '    <span class="label">Available Credit:</span>' +
                '    <span class="value">₹{{card.availableCredit | number:0}}</span>' +
                '  </div>' +
                '  <div class="card-detail">' +
                '    <span class="label">Monthly Spend:</span>' +
                '    <span class="value">₹{{card.monthlySpend | number:0}}</span>' +
                '  </div>' +
                '  <div class="card-detail">' +
                '    <span class="label">Expires:</span>' +
                '    <span class="value">{{card.expiryDate}}</span>' +
                '  </div>' +
                '</div>'
    };
  }]);
})();