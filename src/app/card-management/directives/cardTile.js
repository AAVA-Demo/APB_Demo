(function() {
  'use strict';
  angular.module('creditCard.management').directive('cardTile', function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="card-tile panel panel-primary" ng-click="onSelect({card: card})"><div class="panel-heading"><h4>{{card.cardName}}</h4></div><div class="panel-body"><p><strong>{{card.cardType}}</strong> - {{card.cardNumber}}</p><p>Credit Limit: {{card.creditLimit | currency}}</p><p>Available: {{card.availableCredit | currency}}</p><p>Outstanding: {{card.outstandingAmount | currency}}</p><p>Monthly Spend: {{card.monthlySpend | currency}}</p><p>Utilization: {{card.utilizationPercent}}%</p><p>Expires: {{card.expiryDate}}</p></div></div>'
    };
  });
})();