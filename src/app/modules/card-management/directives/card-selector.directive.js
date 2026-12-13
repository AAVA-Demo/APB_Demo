(function() {
  'use strict';
  angular.module('cardManagementModule').directive('cardSelector', [function() {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        onSelect: '&'
      },
      template: '<div class="card-selector"><div class="card-item" ng-repeat="card in cards" ng-click="selectCard(card)" ng-class="{active: card === selectedCard}"><p><strong>{{card.cardType}}</strong></p><p>{{card.cardNumber}}</p></div></div>',
      link: (scope) => {
        scope.selectedCard = null;
        scope.selectCard = (card) => {
          scope.selectedCard = card;
          scope.onSelect({ card: card });
        };
      }
    };
  }]);
})();