(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardItem', function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="panel panel-default card-item" ng-click="onSelect()"><div class="panel-body"><h4>{{card.cardNumber}}</h4><p>Type: {{card.cardType}}</p><p>Balance: {{card.currentBalance | currency}}</p><p>Limit: {{card.creditLimit | currency}}</p><p>Available: {{card.availableCredit | currency}}</p></div></div>'
    };
  });
})();