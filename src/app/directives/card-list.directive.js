(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardList', ['$filter', function($filter) {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          selectedCards: '=',
          onSelect: '&',
          isSelected: '&',
          sortBy: '=',
          searchQuery: '='
        },
        template: '<div class="card-list">' +
                  '  <div class="row">' +
                  '    <div class="col-xs-12 col-md-6" ng-repeat="card in filteredCards = (cards | filter:searchQuery | orderBy:sortBy) track by card.cardId">' +
                  '      <card-details card="card" selected="isSelected({card: card})" on-click="onSelect({card: card})"></card-details>' +
                  '    </div>' +
                  '  </div>' +
                  '  <div ng-if="filteredCards.length === 0" class="text-center" style="padding: 40px;">' +
                  '    <p>No cards found matching your search.</p>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();