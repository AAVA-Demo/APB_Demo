(function() {
  'use strict';
  angular.module('creditCardModule')
    .directive('cardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-tile panel panel-info" ng-click="selectCard()">' +
                  '  <div class="panel-heading">' +
                  '    <h4>{{card.cardType}} - {{card.cardNumber}}</h4>' +
                  '  </div>' +
                  '  <div class="panel-body">' +
                  '    <p><strong>Card Holder:</strong> {{card.cardHolderName}}</p>' +
                  '    <p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p>' +
                  '    <p><strong>Available Credit:</strong> {{card.availableCredit | currency}}</p>' +
                  '    <p><strong>Outstanding:</strong> {{card.outstandingAmount | currency}}</p>' +
                  '    <p><strong>Monthly Spend:</strong> {{card.monthlySpend | currency}}</p>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.selectCard = function() {
            if (scope.onSelect) {
              scope.onSelect({cardId: scope.card.cardId});
            }
          };
        }
      };
    }]);
})();