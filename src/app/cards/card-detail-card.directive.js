(function() {
  'use strict';
  angular.module('multiCardManagement')
    .directive('cardDetailCard', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: '<div class="panel panel-default card-detail">' +
                  '  <div class="panel-heading">' +
                  '    <h4>{{ card.cardType }} - {{ card.cardNumber }}</h4>' +
                  '  </div>' +
                  '  <div class="panel-body">' +
                  '    <p><strong>Credit Limit:</strong> ${{ card.creditLimit | number:0 }}</p>' +
                  '    <p><strong>Available Credit:</strong> ${{ card.availableCredit | number:0 }}</p>' +
                  '    <p><strong>Outstanding Balance:</strong> ${{ card.outstandingBalance | number:0 }}</p>' +
                  '    <p><strong>Monthly Spend:</strong> ${{ card.monthlySpend | number:2 }}</p>' +
                  '    <p class="text-muted"><small>Last Transaction: {{ card.lastTransactionDate | date:"short" }}</small></p>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();