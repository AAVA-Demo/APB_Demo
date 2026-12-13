(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .directive('cardItem', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-item" ng-click="onSelect({cardId: card.cardId})"><h4>{{card.cardType}} - {{card.bankName}}</h4><div class="card-number">****{{card.cardNumber.slice(-4)}}</div><div class="card-balance">${{card.availableCredit | number:2}} available</div><div class="text-muted">Limit: ${{card.creditLimit | number:2}}</div></div>'
      };
    }]);
})();