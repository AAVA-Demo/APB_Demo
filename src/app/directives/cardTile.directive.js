(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-tile" ng-click="selectCard()"><h4>{{ card.cardHolderName }}</h4><p><strong>Card:</strong> {{ card.cardNumber }}</p><p><strong>Limit:</strong> {{ card.totalCreditLimit | currency }}</p><p><strong>Available:</strong> {{ card.availableCredit | currency }}</p></div>',
        link: function(scope) {
          scope.selectCard = function() {
            scope.onSelect();
          };
        }
      };
    }]);
})();