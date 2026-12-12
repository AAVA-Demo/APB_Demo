(function() {
  'use strict';
  angular.module('app.multicard')
    .directive('cardList', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          onSelect: '&'
        },
        template: '<div class="card-list-container">' +
                  '<div class="list-group">' +
                  '<a href="#" class="list-group-item" ng-repeat="card in cards" ng-click="selectCard(card)" ng-class="{\'active\': card.cardId === selectedCardId}">' +
                  '<h4 class="list-group-item-heading">{{card.cardType}} - {{card.cardNumber}}</h4>' +
                  '<p class="list-group-item-text">Limit: {{card.totalLimit | currency}} | Available: {{card.availableCredit | currency}}</p>' +
                  '</a>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.selectedCardId = null;
          scope.selectCard = function(card) {
            scope.selectedCardId = card.cardId;
            scope.onSelect({ card: card });
          };
        }
      };
    }]);
})();