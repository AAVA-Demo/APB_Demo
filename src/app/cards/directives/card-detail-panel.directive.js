(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardDetailPanel', [cardDetailPanel]);
  function cardDetailPanel() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="panel panel-primary">' +
                '  <div class="panel-heading"><h3>{{card.cardType}} - {{card.issuer}}</h3></div>' +
                '  <div class="panel-body">' +
                '    <div class="row">' +
                '      <div class="col-md-6">' +
                '        <p><strong>Card Number:</strong> {{card.cardNumber}}</p>' +
                '        <p><strong>Card Holder:</strong> {{card.cardHolderName}}</p>' +
                '        <p><strong>Expiry Date:</strong> {{card.expiryDate}}</p>' +
                '      </div>' +
                '      <div class="col-md-6">' +
                '        <p><strong>Total Limit:</strong> ${{card.totalLimit | number:0}}</p>' +
                '        <p><strong>Outstanding Balance:</strong> ${{card.outstandingBalance | number:0}}</p>' +
                '        <p><strong>Available Credit:</strong> ${{card.availableCredit | number:0}}</p>' +
                '        <p><strong>Monthly Spend:</strong> ${{card.monthlySpend | number:0}}</p>' +
                '      </div>' +
                '    </div>' +
                '  </div>' +
                '</div>'
    };
  }
})();