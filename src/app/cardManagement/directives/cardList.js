(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardList', [function() {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        sortOption: '='
      },
      templateUrl: 'src/app/cardManagement/views/cardListTemplate.html',
      link: function(scope) {
        scope.getSortedCards = function() {
          if (!scope.cards) return [];
          const sorted = angular.copy(scope.cards);
          if (scope.sortOption === 'alphabetical') {
            return sorted.sort((a, b) => (a.cardType || '').localeCompare(b.cardType || ''));
          } else if (scope.sortOption === 'lastUsedDate') {
            return sorted.sort((a, b) => new Date(b.lastUsedDate) - new Date(a.lastUsedDate));
          }
          return sorted;
        };
      }
    };
  }]);
})();