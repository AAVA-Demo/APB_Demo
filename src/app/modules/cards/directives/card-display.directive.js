(function() {
  'use strict';
  angular.module('creditCardApp.cards').directive('cardDisplay', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '<',
        onSelect: '&'
      },
      template: '<div class="card-item" ng-click="onSelect({card: card})"><div class="card-number">{{card.cardType}} {{card.cardNumber}}</div><span class="card-status" ng-class="card.status.toLowerCase()">{{card.status}}</span><div style="margin-top:10px;"><strong>Credit Limit:</strong> ${{card.creditLimit | number:0}}</div><div><strong>Available:</strong> ${{card.availableCredit | number:0}}</div><div><strong>Outstanding:</strong> ${{card.outstandingBalance | number:0}}</div><div><strong>Monthly Spend:</strong> ${{card.monthlySpend | number:0}}</div></div>'
    };
  }]);
})();