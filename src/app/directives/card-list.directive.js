(function() {
  'use strict';
  angular.module('creditCard.directives')
    .directive('cardList', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          onSelect: '&',
          selectedId: '='
        },
        template: '<div><div ng-repeat="card in cards" class="card-item" ng-class="{selected: card.cardId === selectedId}" ng-click="selectCard(card.cardId)"><strong>{{ card.cardType }}</strong> {{ card.cardNumber }}<br><small>Limit: {{ card.creditLimit | currency:"₹" }} | Available: {{ card.availableBalance | currency:"₹" }}</small></div></div>',
        link: function(scope) {
          scope.selectCard = function(cardId) {
            scope.onSelect({ cardId: cardId });
          };
        }
      };
    }]);
})();