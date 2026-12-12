(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardTile', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="card-tile" ng-click="onSelect({cardId: card.cardId})"><div class="card-header"><h4>{{card.cardType}}</h4><p>{{card.cardNumber}}</p></div><div class="card-body"><p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Available Credit:</strong> {{card.availableCredit | currency}}</p><p><strong>Outstanding:</strong> {{card.outstandingBalance | currency}}</p></div></div>'
    };
  }]);
})();