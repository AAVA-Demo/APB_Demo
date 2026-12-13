(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement').directive('cardTile', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        selected: '=',
        onSelect: '&'
      },
      template: '<div class="card-tile" ng-class="{selected: selected}" ng-click="onSelect({card: card})"><div class="card-number">{{card.issuer}} {{card.cardNumber}}</div><div class="card-issuer">{{card.cardHolderName}}</div><div class="row card-metric"><div class="col-xs-6"><div class="card-metric-label">Credit Limit</div><div class="card-metric-value">${{card.creditLimit | number:0}}</div></div><div class="col-xs-6"><div class="card-metric-label">Available</div><div class="card-metric-value">${{card.availableCredit | number:0}}</div></div></div><div class="row card-metric"><div class="col-xs-6"><div class="card-metric-label">Balance</div><div class="card-metric-value">${{card.currentBalance | number:0}}</div></div><div class="col-xs-6"><div class="card-metric-label">Monthly Spend</div><div class="card-metric-value">${{card.monthlySpend | number:0}}</div></div></div></div>'
    };
  }]);
})();