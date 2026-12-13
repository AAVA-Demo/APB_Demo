(function() {
  'use strict';
  angular.module('cardManagement.module')
    .directive('creditCard', ['cardSecurityService', function(cardSecurityService) {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: '<div class="credit-card"><div><strong>{{card.cardType}}</strong></div><div class="card-number">{{card.cardNumber}}</div><div>{{card.cardHolderName}}</div><div class="card-info"><div><small>Credit Limit</small><br><strong>₹{{card.creditLimit | number:0}}</strong></div><div><small>Available</small><br><strong>₹{{card.availableCredit | number:0}}</strong></div><div><small>Outstanding</small><br><strong>₹{{card.outstandingAmount | number:0}}</strong></div></div><div style="margin-top:10px;"><small>Expires: {{card.expiryDate}}</small> | <small>Status: {{card.status}}</small></div></div>'
      };
    }]);
})();