(function() {
  'use strict';
  angular.module('cards.module')
    .directive('cardList', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          onSelect: '&'
        },
        template: '<div class="card-item" ng-repeat="card in cards track by card.cardId" ng-click="onSelect({cardId: card.cardId})" ng-class="{selected: card.cardId === selectedId}"><div class="row"><div class="col-xs-8"><div class="card-number">{{card.cardNumber}}</div><div><small>{{card.cardType}} - {{card.issuer}}</small></div></div><div class="col-xs-4 text-right"><div><strong>${{card.availableCredit | number:0}}</strong></div><div><small>Available</small></div></div></div></div>'
      };
    }]);
})();