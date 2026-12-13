(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .directive('cardList', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          selectedCard: '=',
          onSelect: '&'
        },
        template: '<div class="list-group">' +
                  '  <a ng-repeat="card in cards track by card.cardId" ' +
                  '     class="list-group-item" ' +
                  '     ng-class="{active: card.cardId === selectedCard.cardId}" ' +
                  '     ng-click="selectCard(card.cardId)">' +
                  '    <h4 class="list-group-item-heading">{{ card.cardType }} {{ card.cardNumber }}</h4>' +
                  '    <p class="list-group-item-text">Credit Limit: {{ card.creditLimit | currency }}</p>' +
                  '    <p class="list-group-item-text">Available: {{ card.availableCredit | currency }}</p>' +
                  '    <p class="list-group-item-text">Outstanding: {{ card.outstandingBalance | currency }}</p>' +
                  '  </a>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.selectCard = function(cardId) {
            scope.onSelect({ cardId: cardId });
          };
        }
      };
    }]);
})();