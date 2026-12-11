(function() {
  'use strict';
  angular.module('app.creditCards')
    .directive('cardSummaryCard', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: '<div class="card-summary" ng-click="navigateToDetails()"><div class="card-number">{{card.cardType}} {{card.cardNumber}}</div><div><strong>Credit Limit:</strong> ₹{{card.creditLimit | number}}</div><div><strong>Available:</strong> ₹{{card.availableCredit | number}}</div><div><strong>Outstanding:</strong> ₹{{card.outstandingAmount | number}}</div><div><strong>Utilization:</strong> {{card.utilization}}%</div><div class="utilization-bar"><div class="utilization-fill" ng-style="{width: card.utilization + \'%\'}"></div></div></div>',
        link: function(scope, element, attrs) {
          scope.navigateToDetails = function() {
            window.location.href = '#/cards/' + scope.card.cardId;
          };
        }
      };
    }]);
})();