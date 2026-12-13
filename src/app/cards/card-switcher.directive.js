(function() {
  'use strict';
  angular.module('cardManagementModule').directive('cardSwitcher', ['CardService', function(CardService) {
    return {
      restrict: 'E',
      scope: {
        cards: '='
      },
      template: '<div class="form-group"><label>Select Card:</label><select class="form-control" ng-model="selectedCard" ng-options="card.cardNumber for card in cards" ng-change="switchCard()"><option value="">All Categories</option></select></div>',
      link: function(scope, element, attrs) {
        scope.selectedCard = CardService.getSelectedCard();
        scope.switchCard = function() {
          CardService.selectCard(scope.selectedCard);
        };
      }
    };
  }]);
})();