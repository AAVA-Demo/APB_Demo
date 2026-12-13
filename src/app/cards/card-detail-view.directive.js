(function() {
  'use strict';
  angular.module('app.cards').directive('cardDetailView', function() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="kpi-card"><div class="row"><div class="col-md-6"><h3>{{ card.cardNumber }}</h3><p><strong>Card Holder:</strong> {{ card.cardHolderName }}</p><p><strong>Card Type:</strong> {{ card.cardType }}</p><p><strong>Issuer:</strong> {{ card.issuerBank }}</p><p><strong>Expiry:</strong> {{ card.expiryDate }}</p><p><strong>Status:</strong> <span class="label" ng-class="{\'label-success\': card.status === \'Active\', \'label-danger\': card.status !== \'Active\'}">{{ card.status }}</span></p></div><div class="col-md-6"><div class="row"><div class="col-xs-6"><div style="background: #ecf0f1; padding: 15px; border-radius: 4px; margin-bottom: 10px;"><p class="text-muted" style="margin: 0; font-size: 12px;">Credit Limit</p><p style="margin: 0; font-size: 20px; font-weight: bold;">{{ card.creditLimit | currency }}</p></div></div><div class="col-xs-6"><div style="background: #ecf0f1; padding: 15px; border-radius: 4px; margin-bottom: 10px;"><p class="text-muted" style="margin: 0; font-size: 12px;">Current Balance</p><p style="margin: 0; font-size: 20px; font-weight: bold;">{{ card.currentBalance | currency }}</p></div></div><div class="col-xs-12"><div style="background: #2ecc71; color: white; padding: 15px; border-radius: 4px;"><p style="margin: 0; font-size: 12px;">Available Credit</p><p style="margin: 0; font-size: 24px; font-weight: bold;">{{ card.availableCredit | currency }}</p></div></div></div></div></div></div>'
    };
  });
})();