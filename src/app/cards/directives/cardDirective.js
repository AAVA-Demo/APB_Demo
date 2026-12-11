(function() {
  'use strict';
  angular.module('cardManagementModule').directive('cardItem', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="card-item" ng-click="onSelect({cardId: card.cardId})"><div class="card-number">{{card.cardType}} {{card.cardNumber}}</div><div><small>{{card.cardholderName}}</small></div><div class="row" style="margin-top:10px;"><div class="col-xs-6"><strong>Limit:</strong> ${{card.creditLimit | number:0}}</div><div class="col-xs-6"><strong>Available:</strong> ${{card.availableCredit | number:2}}</div></div></div>'
    };
  }]);
})();