(function() {
  'use strict';
  angular.module('cardManagement').directive('cardListItem', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="card-item" ng-click="onSelect({card: card})"><div class="card-number">{{card.cardNumber}}</div><div class="card-type">{{card.cardType}} - {{card.bankName}}</div><div><span class="card-status" ng-class="card.status.toLowerCase()">{{card.status}}</span></div><div style="margin-top:10px;"><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</div><div><strong>Available:</strong> {{card.availableCredit | currency}}</div><div ng-if="card.spendSummary"><strong>Monthly Spend:</strong> {{card.spendSummary.monthlySpend | currency}}</div></div>'
    };
  }]);
})();