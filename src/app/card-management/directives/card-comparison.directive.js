(function() {
  'use strict';
  angular.module('cardManagementModule')
    .directive('cardComparison', ['cardManagementService', function(cardManagementService) {
      return {
        restrict: 'E',
        scope: {
          cardIds: '='
        },
        templateUrl: 'src/app/card-management/views/card-comparison-template.html',
        link: function(scope, element, attrs) {
          scope.cards = [];
          scope.loading = true;
          
          scope.loadCards = function() {
            if (!scope.cardIds || scope.cardIds.length === 0) return;
            
            var promises = scope.cardIds.map(function(cardId) {
              return cardManagementService.getCardById(cardId);
            });
            
            Promise.all(promises).then(function(cards) {
              scope.cards = cards;
              scope.loading = false;
              scope.$apply();
            });
          };
          
          scope.$watch('cardIds', function(newVal, oldVal) {
            if (newVal) {
              scope.loadCards();
            }
          });
        }
      };
    }]);
})();