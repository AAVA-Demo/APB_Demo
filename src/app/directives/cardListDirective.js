(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardList', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          selectedCard: '=',
          onSelect: '&'
        },
        template: '<div class="card-list"><div class="card-item" ng-repeat="card in cards" ng-click="selectCard(card)" ng-class="{active: card.cardId === selectedCard.cardId}"><div class="card-header"><span class="card-type">{{card.cardType}}</span><span class="card-number">{{card.cardNumber}}</span></div><div class="card-body"><p><strong>Credit Limit:</strong> ${{card.creditLimit}}</p><p><strong>Available:</strong> ${{card.availableCredit}}</p><p><strong>Outstanding:</strong> ${{card.outstandingBalance}}</p></div></div></div>',
        link: function(scope, element, attrs) {
          scope.selectCard = function(card) {
            scope.selectedCard = card;
            scope.onSelect({card: card});
          };
        }
      };
    }]);
})();