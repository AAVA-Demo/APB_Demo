(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .directive('cardPortfolioWidget', ['CardSelectionService', function(CardSelectionService) {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          onCardSelect: '&'
        },
        templateUrl: 'src/app/cardManagement/views/card-portfolio-widget.html',
        link: function(scope, element, attrs) {
          scope.selectedCardId = null;
          scope.selectCard = function(card) {
            scope.selectedCardId = card.cardId;
            CardSelectionService.selectCard(card.cardId, card);
            if (scope.onCardSelect) {
              scope.onCardSelect({card: card});
            }
          };
          scope.isSelected = function(cardId) {
            return scope.selectedCardId === cardId;
          };
        }
      };
    }]);
})();