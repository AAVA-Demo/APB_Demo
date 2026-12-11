(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardSelector', ['CardManagementService', '$rootScope', function(CardManagementService, $rootScope) {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        onSelect: '&'
      },
      templateUrl: 'src/app/creditCard/views/card-selector.html',
      link: function(scope, element, attrs) {
        scope.selectedCardId = CardManagementService.getSelectedCard();
        scope.selectCard = function(card) {
          scope.selectedCardId = card.cardId;
          CardManagementService.setSelectedCard(card.cardId);
          $rootScope.$broadcast('cardSelected', card);
          if (scope.onSelect) {
            scope.onSelect({card: card});
          }
        };
      }
    };
  }]);
})();