(function() {
  'use strict';
  angular.module('app.cards')
    .directive('cardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-tile panel panel-primary" ng-click="selectCard()">' +
                  '  <div class="panel-heading">' +
                  '    <h3 class="panel-title">{{ card.cardType }} - {{ card.cardNumber }}</h3>' +
                  '  </div>' +
                  '  <div class="panel-body">' +
                  '    <p><strong>Card Holder:</strong> {{ card.cardHolderName }}</p>' +
                  '    <p><strong>Expiry:</strong> {{ card.expiryDate }}</p>' +
                  '    <p><strong>Credit Limit:</strong> {{ card.creditLimit | currency }}</p>' +
                  '    <p><strong>Available Credit:</strong> {{ card.availableCredit | currency }}</p>' +
                  '    <p><strong>Outstanding:</strong> {{ card.outstandingAmount | currency }}</p>' +
                  '    <p ng-if="card.spendSummary"><strong>Monthly Spend:</strong> {{ card.spendSummary.monthlySpend | currency }}</p>' +
                  '    <p ng-if="card.spendSummary"><strong>Utilization:</strong> {{ card.spendSummary.utilizationPercentage | number:2 }}%</p>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.selectCard = function() {
            scope.onSelect({ cardId: scope.card.cardId });
          };
        }
      };
    }]);
})();