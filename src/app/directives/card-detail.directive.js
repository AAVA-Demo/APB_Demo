(function() {
  'use strict';
  angular.module('creditCard.directives')
    .directive('cardDetail', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: '<div ng-if="card" class="kpi-card"><h3>{{ card.cardType }} {{ card.cardNumber }}</h3><div class="row"><div class="col-xs-6"><strong>Credit Limit:</strong> {{ card.creditLimit | currency:"₹" }}</div><div class="col-xs-6"><strong>Available Balance:</strong> {{ card.availableBalance | currency:"₹" }}</div></div><div class="row" style="margin-top: 10px;"><div class="col-xs-6"><strong>Outstanding:</strong> {{ card.outstandingBalance | currency:"₹" }}</div><div class="col-xs-6"><strong>Monthly Spend:</strong> {{ card.monthlySpend | currency:"₹" }}</div></div><div style="margin-top: 10px;"><strong>Last Transaction:</strong> {{ card.lastTransactionDate | date:"medium" }}</div></div><div ng-if="!card" class="text-center text-muted"><p>Select a card to view details</p></div>'
      };
    }]);
})();