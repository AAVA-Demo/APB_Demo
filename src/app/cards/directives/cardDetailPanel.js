(function() {
  'use strict';
  angular.module('cardManagement').directive('cardDetailPanel', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="panel panel-default" ng-if="card">' +
                '  <div class="panel-heading"><strong>Card Details</strong></div>' +
                '  <div class="panel-body">' +
                '    <table class="table table-bordered">' +
                '      <tr><td><strong>Card Number</strong></td><td>{{card.cardNumber}}</td></tr>' +
                '      <tr><td><strong>Card Type</strong></td><td>{{card.cardType}}</td></tr>' +
                '      <tr><td><strong>Issuer</strong></td><td>{{card.issuer}}</td></tr>' +
                '      <tr><td><strong>Credit Limit</strong></td><td>USD {{card.creditLimit | number:2}}</td></tr>' +
                '      <tr><td><strong>Available Credit</strong></td><td>USD {{card.availableCredit | number:2}}</td></tr>' +
                '      <tr><td><strong>Outstanding Balance</strong></td><td>USD {{card.outstandingBalance | number:2}}</td></tr>' +
                '      <tr><td><strong>Current Spend</strong></td><td>USD {{card.currentSpend | number:2}}</td></tr>' +
                '      <tr><td><strong>Expiry Date</strong></td><td>{{card.expiryDate}}</td></tr>' +
                '      <tr><td><strong>Status</strong></td><td><span class="label label-success">{{card.status}}</span></td></tr>' +
                '    </table>' +
                '  </div>' +
                '</div>'
    };
  }]);
})();