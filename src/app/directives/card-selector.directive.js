(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardSelector', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        selectedCard: '=',
        onSelect: '&'
      },
      template: '<div class="card-selector"><h4>Select a Card</h4><div class="card-item" ng-repeat="card in cards" ng-class="{active: card.cardId === selectedCard.cardId}" ng-click="selectCard(card)"><strong>{{card.cardType}}</strong><br><span>{{card.cardNumber}}</span><br><small>{{card.bankName}}</small></div></div>',
      link: function(scope, element, attrs) {
        scope.selectCard = function(card) {
          scope.selectedCard = card;
          $timeout(function() {
            scope.onSelect({card: card});
          }, 0);
        };
      }
    };
  }]);
})();