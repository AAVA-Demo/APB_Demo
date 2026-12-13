(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .directive('cardList', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          onSelect: '&'
        },
        template: '<div class="card-list">' +
                  '<div class="card-item" ng-repeat="card in cards" ng-click="selectCard(card)" ng-class="{selected: card === selectedCard}">' +
                  '<div class="card-preview">' +
                  '<h4>{{card.cardType}}</h4>' +
                  '<p>{{card.cardNumber}}</p>' +
                  '</div>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.selectedCard = null;
          scope.selectCard = function(card) {
            scope.selectedCard = card;
            scope.onSelect({card: card});
          };
        }
      };
    }]);
})();