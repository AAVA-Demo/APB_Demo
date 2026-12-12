(function() {
  'use strict';
  angular.module('cardManagementModule')
    .directive('cardSwitcher', ['CardDataService', '$timeout', function(CardDataService, $timeout) {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          selectedCard: '=',
          onSwitch: '&'
        },
        template: '<div class="card-switcher">' +
                  '<select class="form-control" ng-model="selectedCard" ng-change="switchCard()" ng-options="card.cardId as (card.cardType + " - " + card.cardNumber) for card in cards">' +
                  '</select>' +
                  '</div>',
        link: function(scope, element, attrs) {
          var switchStart = null;
          scope.switchCard = function() {
            switchStart = Date.now();
            CardDataService.getCardById(scope.selectedCard)
              .then(function(card) {
                var elapsed = Date.now() - switchStart;
                if (elapsed < 500) {
                  $timeout(function() {
                    scope.onSwitch({card: card});
                  }, 500 - elapsed);
                } else {
                  scope.onSwitch({card: card});
                }
              });
          };
        }
      };
    }]);
})();