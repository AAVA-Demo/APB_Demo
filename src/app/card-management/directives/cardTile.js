(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .directive('cardTile', [cardTile]);
  function cardTile() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="card-tile" ng-click="onSelect({cardId: card.cardId})"><div class="card-type">{{card.cardType}}</div><div class="card-number">{{card.cardNumber}}</div><div class="card-issuer">{{card.issuerName}}</div><div class="card-metrics"><div class="metric"><span class="label">Credit Limit:</span> <span class="value">₹{{card.creditLimit | number:0}}</span></div><div class="metric"><span class="label">Available:</span> <span class="value">₹{{card.availableCredit | number:0}}</span></div><div class="metric"><span class="label">Outstanding:</span> <span class="value">₹{{card.outstandingAmount | number:0}}</span></div></div><div class="card-status" ng-class="{active: card.status === \'Active\'}">{{card.status}}</div></div>'
    };
  }
})();