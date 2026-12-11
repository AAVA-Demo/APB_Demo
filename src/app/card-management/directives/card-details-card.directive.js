(function() {
  'use strict';
  angular.module('creditCard.management')
    .directive('cardDetailsCard', ['CardDataService', function(CardDataService) {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: '<div class="card-item"><h4>{{card.cardType}} - {{card.cardNumber}}</h4><p><strong>Issuer:</strong> {{card.issuer}}</p><p><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:2}}</p><p><strong>Available:</strong> ₹{{card.availableCredit | number:2}}</p><p><strong>Outstanding:</strong> ₹{{card.outstandingBalance | number:2}}</p><p><strong>Current Month Spend:</strong> ₹{{card.currentMonthSpend | number:2}}</p><div ng-if="card.spendingPattern"><h5>Spending Pattern</h5><p ng-repeat="(cat, amt) in card.spendingPattern.categoryBreakdown">{{cat}}: ₹{{amt | number:2}}</p></div></div>',
        link: function(scope) {
          if (scope.card && scope.card.cardId) {
            CardDataService.getCardDetails(scope.card.cardId).then(function(details) {
              scope.card = details;
            });
          }
        }
      };
    }]);
})();