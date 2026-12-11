(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .directive('cardComparison', ['CardManagementService', function(CardManagementService) {
      return {
        restrict: 'E',
        scope: {
          cards: '='
        },
        templateUrl: 'src/app/card-management/views/card-comparison.html',
        link: function(scope, element, attrs) {
          scope.comparisonData = [];
          scope.$watch('cards', function(newCards) {
            if (newCards && newCards.length > 0) {
              scope.comparisonData = newCards.map(function(card) {
                return {
                  cardId: card.cardId,
                  cardName: card.cardName,
                  monthlySpend: card.monthlySpend,
                  creditLimit: card.creditLimit,
                  utilizationRate: card.utilizationRate,
                  outstandingAmount: card.outstandingAmount
                };
              });
            } else {
              scope.comparisonData = [];
            }
          }, true);
        }
      };
    }]);
})();