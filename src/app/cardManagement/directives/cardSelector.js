(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardSelector', cardSelector);
  function cardSelector() {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        selectedCardId: '=',
        onSelect: '&'
      },
      template: '<div class="card-item" ng-repeat="card in cards" ng-class="{selected: card.cardId === selectedCardId}" ng-click="selectCard(card.cardId)"><div class="row"><div class="col-xs-8"><strong>{{card.cardType}} - {{card.bankName}}</strong><br><span class="card-number">{{card.cardNumber | cardMask}}</span></div><div class="col-xs-4 text-right"><small>Limit</small><br><strong>{{card.creditLimit | currency:"₹"}}</strong></div></div></div>',
      link: function(scope) {
        scope.selectCard = function(cardId) {
          scope.selectedCardId = cardId;
          scope.onSelect({ cardId: cardId });
        };
      }
    };
  }
})();