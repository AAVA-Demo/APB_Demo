(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardDetailCard', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="panel panel-primary"><div class="panel-heading"><h3 class="panel-title">{{card.cardType}} - {{card.bankName}}</h3></div><div class="panel-body"><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:2}}</p><p><strong>Available Credit:</strong> ₹{{card.availableCredit | number:2}}</p><p><strong>Outstanding Balance:</strong> ₹{{card.outstandingBalance | number:2}}</p><p><strong>Monthly Spend:</strong> ₹{{card.monthlySpend | number:2}}</p><p><strong>Utilization Rate:</strong> {{card.getUtilization()}}%</p><div ng-if="card.spendBreakdown"><h4>Spend Breakdown</h4><ul><li ng-repeat="(category, amount) in card.spendBreakdown">{{category}}: ₹{{amount | number:2}}</li></ul></div></div></div>'
    };
  }]);
})();