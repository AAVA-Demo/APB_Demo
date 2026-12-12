(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardSelector', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          selectedCard: '=',
          onSelect: '&'
        },
        template: '<div class="list-group">' +
                  '  <a ng-repeat="card in cards" ' +
                  '     class="list-group-item" ' +
                  '     ng-class="{active: card.cardId === selectedCard.cardId}" ' +
                  '     ng-click="selectCard(card)" ' +
                  '     style="cursor: pointer;">' +
                  '    <h4 class="list-group-item-heading">{{card.cardName}}</h4>' +
                  '    <p class="list-group-item-text">{{card.cardNumber}} - {{card.cardType}}</p>' +
                  '  </a>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.selectCard = function(card) {
            scope.selectedCard = card;
            scope.onSelect({card: card});
          };
        }
      };
    }]);
})();