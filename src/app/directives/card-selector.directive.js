(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardSelector', ['CardManagementService', function(CardManagementService) {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          onSelect: '&'
        },
        template: '<div class="card-selector"><div ng-repeat="card in cards track by card.cardId" class="card-item" ng-click="selectCard(card.cardId)"><span>{{card.maskedCardNumber}}</span></div></div>',
        link: function(scope) {
          scope.selectCard = function(cardId) {
            CardManagementService.setSelectedCard(cardId);
            if (scope.onSelect) {
              scope.onSelect({cardId: cardId});
            }
          };
        }
      };
    }]);
})();