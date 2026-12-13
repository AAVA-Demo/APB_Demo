(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardDisplay', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="panel panel-default card-display" ng-click="onSelect()"><div class="panel-body"><h4>{{ card.cardType }}</h4><p><strong>{{ card.cardNumber }}</strong></p><p>Limit: {{ card.creditLimit | currency }}</p><p>Balance: {{ card.currentBalance | currency }}</p><p>Available: {{ card.availableCredit | currency }}</p></div></div>',
      link: function(scope, element) {
        element.css('cursor', 'pointer');
      }
    };
  }]);
})();