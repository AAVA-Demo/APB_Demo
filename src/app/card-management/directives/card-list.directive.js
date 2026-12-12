(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .directive('cardList', ['CardRepositoryService', function(CardRepositoryService) {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          onSelect: '&',
          selectedCard: '=',
          comparisonMode: '=',
          selectedCards: '=',
          onToggleSelection: '&'
        },
        templateUrl: 'src/app/card-management/directives/card-list.template.html'
      };
    }]);
})();