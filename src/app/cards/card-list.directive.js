(function() {
  'use strict';
  angular.module('creditCardApp.cards')
    .directive('cardList', ['CardManagementService', function(CardManagementService) {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          onSelect: '&'
        },
        template: '<div class="card-item" ng-repeat="card in cards track by card.cardId" ng-click="selectCard(card)"><h4>{{card.bankName}} {{card.cardType}}</h4><p>{{card.cardNumber}}</p></div>',
        link: function(scope) {
          scope.selectCard = function(card) {
            if (scope.onSelect) {
              scope.onSelect({card: card});
            }
          };
        }
      };
    }]);
})();