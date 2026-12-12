(function() {
  'use strict';
  angular.module('app.cardManagement').directive('cardDetail', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="card-detail" ng-if="card"><h3>{{card.cardType}} Details</h3><div class="row"><div class="col-md-6"><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Card Holder:</strong> {{card.cardHolderName}}</p><p><strong>Expiry Date:</strong> {{card.expiryDate}}</p><p><strong>Issuer Bank:</strong> {{card.issuerBank}}</p></div><div class="col-md-6"><p><strong>Credit Limit:</strong> ₹{{card.creditLimit | number}}</p><p><strong>Current Balance:</strong> ₹{{card.currentBalance | number}}</p><p><strong>Available Credit:</strong> ₹{{card.availableCredit | number}}</p><p><strong>Outstanding Amount:</strong> ₹{{card.outstandingAmount | number}}</p></div></div></div>'
    };
  }]);
})();