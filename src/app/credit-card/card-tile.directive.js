(function() {
  'use strict';
  angular.module('creditCardModule').directive('cardTile', cardTile);
  cardTile.$inject = ['CardSelectionService'];
  function cardTile(CardSelectionService) {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '=',
        selectedId: '='
      },
      template: '<div class="card-tile panel" ng-class="{\"panel-primary\": isSelected, \"panel-default\": !isSelected}" ng-click="handleClick()" ng-style="{\"border-left\": \"5px solid \" + card.color}"><div class="panel-body"><h4>{{card.cardType}} - {{card.cardNumber}}</h4><p><strong>{{card.issuer}}</strong></p><p>Limit: {{card.creditLimit | currency}}</p><p>Available: {{card.availableCredit | currency}}</p><p>Outstanding: {{card.outstandingAmount | currency}}</p></div></div>',
      link: function(scope) {
        scope.isSelected = false;
        scope.$watch('selectedId', function(newVal) {
          scope.isSelected = (newVal === scope.card.cardId);
        });
        scope.handleClick = function() {
          if (scope.onSelect) {
            scope.onSelect(scope.card.cardId);
          }
        };
      }
    };
  }
})();