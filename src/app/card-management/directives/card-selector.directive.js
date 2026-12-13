(function() {
  'use strict';
  angular.module('creditCard.management')
    .directive('cardSelector', ['CardManagementService', function(CardManagementService) {
      return {
        restrict: 'E',
        scope: {
          cards: '<',
          onSelect: '&'
        },
        template: '<div class="card-selector">' +
                  '<label>Select Card:</label>' +
                  '<select class="form-control" ng-model="selectedCardId" ng-change="handleChange()">' +
                  '<option ng-repeat="card in cards" value="{{ card.cardId }}">{{ card.cardName }} - ****{{ card.cardNumber.slice(-4) }}</option>' +
                  '</select>' +
                  '</div>',
        link: function(scope) {
          scope.selectedCardId = CardManagementService.getActiveCard() ? CardManagementService.getActiveCard().cardId : null;
          scope.handleChange = function() {
            CardManagementService.setActiveCard(scope.selectedCardId);
            if (scope.onSelect) {
              scope.onSelect({ cardId: scope.selectedCardId });
            }
          };
        }
      };
    }]);
})();