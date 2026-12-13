(function() {
  'use strict';
  angular.module('creditCardApp.creditCards')
    .directive('cardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onClick: '&'
        },
        template: '<div class="card-tile" ng-click="onClick()"><div class="row"><div class="col-xs-8"><h4 style="margin-top: 0;">{{card.cardName}}</h4><p class="masked-number">{{card.maskedCardNumber}}</p><p class="text-muted"><small>{{card.cardType}} | Exp: {{card.expiryDate}}</small></p></div><div class="col-xs-4 text-right"><p><strong>Limit</strong><br>₹{{card.creditLimit | number}}</p><p><strong>Available</strong><br>₹{{card.availableCredit | number}}</p></div></div><div class="row" ng-if="card.metrics"><div class="col-xs-12"><hr style="margin: 10px 0;"><p class="text-muted"><small>Monthly Spend: ₹{{card.metrics.monthlySpend | number}} | Utilization: {{card.metrics.utilizationRate}}%</small></p></div></div></div>'
      };
    }]);
})();