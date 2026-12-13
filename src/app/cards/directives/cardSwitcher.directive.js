(function() {
  'use strict';
  angular.module('creditCardModule')
    .directive('cardSwitcher', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          onSelect: '&'
        },
        template: '<div class="card-switcher"><select class="form-control" ng-model="selectedCardId" ng-change="selectCard()"><option value="">Select a card</option><option ng-repeat="card in cards" value="{{card.cardId}}">{{card.cardNumber}}</option></select></div>',
        link: function(scope, element, attrs) {
          scope.selectCard = function() {
            scope.onSelect({ cardId: scope.selectedCardId });
          };
        }
      };
    }]);
})();