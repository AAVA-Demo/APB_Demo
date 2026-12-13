(function() {
  'use strict';
  angular.module('creditCardModule')
    .directive('cardList', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          onSelect: '&',
          selectedCards: '='
        },
        template: '<div class="card-item" ng-repeat="card in cards track by card.cardId" ng-click="onSelect({card: card})" ng-class="{selected: isSelected(card)}">' +
                  '<div class="row">' +
                  '<div class="col-md-6"><strong>{{ card.cardType }}</strong> - {{ card.issuer }}</div>' +
                  '<div class="col-md-6 text-right">{{ card.cardNumber }}</div>' +
                  '</div>' +
                  '<div class="row" style="margin-top: 10px;">' +
                  '<div class="col-md-3"><small>Limit:</small> ${{ card.creditLimit | number:0 }}</div>' +
                  '<div class="col-md-3"><small>Available:</small> ${{ card.availableCredit | number:0 }}</div>' +
                  '<div class="col-md-3"><small>Balance:</small> ${{ card.currentBalance | number:0 }}</div>' +
                  '<div class="col-md-3"><small>Monthly Spend:</small> ${{ card.monthlySpend | number:0 }}</div>' +
                  '</div>' +
                  '</div>',
        link: function(scope) {
          scope.isSelected = function(card) {
            return scope.selectedCards && scope.selectedCards.indexOf(card.cardId) !== -1;
          };
        }
      };
    }]);
})();