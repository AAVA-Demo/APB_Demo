(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardDetail', function() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="panel panel-primary"><div class="panel-heading"><h3 class="panel-title">Card Details: {{card.cardNumber}}</h3></div><div class="panel-body"><p><strong>Type:</strong> {{card.cardType}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Current Balance:</strong> {{card.currentBalance | currency}}</p><p><strong>Available Credit:</strong> {{card.availableCredit | currency}}</p><p><strong>Monthly Spend:</strong> {{card.monthlySpend | currency}}</p></div></div>'
    };
  });
})();