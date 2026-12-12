(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .directive('cardDetailView', cardDetailView);
  cardDetailView.$inject = ['CreditCardDataService'];
  function cardDetailView(CreditCardDataService) {
    return {
      restrict: 'A',
      scope: {
        card: '='
      },
      templateUrl: 'src/app/card-management/card-detail.html',
      link: function(scope, element, attrs) {
        scope.$watch('card', function(newCard) {
          if (newCard && newCard.cardId) {
            loadCardDetails(newCard);
          }
        });
        function loadCardDetails(card) {
          if (!card.spendAnalysis) {
            CreditCardDataService.getCardSpendAnalysis(card.cardId).then(function(analysis) {
              scope.card.spendAnalysis = analysis;
            });
          }
        }
      }
    };
  }
})();