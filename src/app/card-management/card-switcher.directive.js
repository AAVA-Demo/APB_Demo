(function() {
  'use strict';
  angular.module('app.cardManagement').directive('cardSwitcher', ['CardDataService', '$location', function(CardDataService, $location) {
    return {
      restrict: 'E',
      scope: {
        currentCardId: '='
      },
      template: '<select class="form-control" ng-model="selectedCard" ng-change="switchCard()" ng-options="card.cardId as card.cardNumber for card in cards"><option value="">Select a card</option></select>',
      link: function(scope, element, attrs) {
        scope.cards = [];
        scope.selectedCard = scope.currentCardId;
        CardDataService.getAllUserCards().then(function(cards) {
          scope.cards = cards;
        });
        scope.switchCard = function() {
          if (scope.selectedCard) {
            $location.path('/cards/' + scope.selectedCard);
          }
        };
      }
    };
  }]);
})();