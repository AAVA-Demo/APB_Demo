(function() {
  'use strict';
  angular.module('app.cards').directive('cardSelector', [function() {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        onSelect: '&'
      },
      template: '<div class="form-group">' +
                '  <label>Select Card:</label>' +
                '  <select class="form-control" ng-model="selectedCard" ng-change="selectCard()" ng-options="card.cardId as card.cardNumber for card in cards">' +
                '    <option value="">-- Choose a card --</option>' +
                '  </select>' +
                '</div>',
      link: function(scope) {
        scope.selectedCard = '';
        scope.selectCard = function() {
          if (scope.selectedCard) {
            scope.onSelect({ cardId: scope.selectedCard });
          }
        };
      }
    };
  }]);
})();