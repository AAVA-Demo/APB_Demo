(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardList', [function() {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        onSelect: '&'
      },
      template: '<div class="row"><div class="col-md-4" ng-repeat="card in cards"><div class="panel panel-default card-item" ng-click="selectCard(card)"><div class="panel-body"><h4>{{card.cardType}} {{card.cardNumber}}</h4><p><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</p><p><strong>Available Credit:</strong> ${{card.availableCredit | number:2}}</p><p><strong>Outstanding:</strong> ${{card.outstandingAmount | number:2}}</p><p><strong>Monthly Spend:</strong> ${{card.monthlySpend | number:2}}</p></div></div></div></div>',
      link: function(scope) {
        scope.selectCard = function(card) {
          scope.onSelect({card: card});
        };
      }
    };
  }]);
})();