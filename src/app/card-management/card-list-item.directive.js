(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .directive('cardListItem', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="panel panel-default card-item" ng-click="selectCard()" style="cursor:pointer;margin-bottom:15px;">' +
                  '  <div class="panel-heading">' +
                  '    <h4 class="panel-title">{{card.cardType}} - {{card.cardNumber}}</h4>' +
                  '  </div>' +
                  '  <div class="panel-body">' +
                  '    <p><strong>Holder:</strong> {{card.cardHolderName}}</p>' +
                  '    <p><strong>Limit:</strong> ${{card.creditLimit | number:2}}</p>' +
                  '    <p><strong>Balance:</strong> ${{card.outstandingBalance | number:2}}</p>' +
                  '    <p><strong>Available:</strong> ${{card.availableCredit | number:2}}</p>' +
                  '    <p><strong>Monthly Spend:</strong> ${{card.monthlySpend | number:2}}</p>' +
                  '  </div>' +
                  '</div>',
        link: function(scope) {
          scope.selectCard = function() {
            scope.onSelect({ card: scope.card });
          };
        }
      };
    }]);
})();