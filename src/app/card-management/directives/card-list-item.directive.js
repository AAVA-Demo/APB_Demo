(function() {
  'use strict';
  angular.module('app.cardManagement').directive('cardListItem', function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="card-item" ng-click="onSelect({card: card})"><h4>{{card.cardType}} - {{card.issuer}}</h4><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</p><p><strong>Current Balance:</strong> ${{card.currentBalance | number:2}}</p><p><strong>Available Credit:</strong> ${{card.availableCredit | number:2}}</p><p><strong>Status:</strong> <span class="label label-success">{{card.status}}</span></p><p ng-if="card.monthlySpend"><strong>Monthly Spend:</strong> ${{card.monthlySpend | number:2}}</p></div>'
    };
  });
})();