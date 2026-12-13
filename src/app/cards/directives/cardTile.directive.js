(function() {
  'use strict';
  angular.module('multiCardModule')
    .directive('cardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&',
          selected: '='
        },
        template: '<div class="card-tile" ng-class="{selected: selected}" ng-click="selectCard()"><div class="card-number">{{card.cardNumber}}</div><div><strong>{{card.cardType}}</strong> - {{card.cardHolderName}}</div><div>Limit: ₹{{card.creditLimit | number:0}} | Available: ₹{{card.availableCredit | number:0}}</div><div>Outstanding: ₹{{card.outstandingAmount | number:2}}</div></div>',
        link: function(scope, element, attrs) {
          scope.selectCard = function() {
            scope.onSelect({ cardId: scope.card.cardId });
          };
        }
      };
    }]);
})();