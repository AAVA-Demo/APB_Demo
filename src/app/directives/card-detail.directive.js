(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardDetail', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: '<div class="panel panel-primary">' +
                  '  <div class="panel-heading">' +
                  '    <h3 class="panel-title">{{card.cardType}} - {{card.bankName}}</h3>' +
                  '  </div>' +
                  '  <div class="panel-body">' +
                  '    <div class="row">' +
                  '      <div class="col-md-6">' +
                  '        <h4>Card Information</h4>' +
                  '        <p><strong>Card Number:</strong> {{card.cardNumber}}</p>' +
                  '        <p><strong>Card Type:</strong> {{card.cardType}}</p>' +
                  '        <p><strong>Bank Name:</strong> {{card.bankName}}</p>' +
                  '        <p><strong>Expiry Date:</strong> {{card.expiryDate}}</p>' +
                  '        <p><strong>Status:</strong> <span class="label label-{{card.status === \"Active\" ? \"success\" : \"danger\"}}">{{card.status}}</span></p>' +
                  '      </div>' +
                  '      <div class="col-md-6">' +
                  '        <h4>Financial Details</h4>' +
                  '        <p><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</p>' +
                  '        <p><strong>Available Credit:</strong> ${{card.availableCredit | number:2}}</p>' +
                  '        <p><strong>Outstanding Balance:</strong> ${{card.outstandingBalance | number:2}}</p>' +
                  '        <p><strong>Monthly Spend:</strong> ${{card.monthlySpend | number:2}}</p>' +
                  '        <p><strong>Utilization Rate:</strong> {{((card.creditLimit - card.availableCredit) / card.creditLimit * 100) | number:2}}%</p>' +
                  '      </div>' +
                  '    </div>' +
                  '    <div class="row" style="margin-top: 20px;">' +
                  '      <div class="col-md-12">' +
                  '        <h4>Spending Breakdown</h4>' +
                  '        <div class="progress">' +
                  '          <div class="progress-bar progress-bar-success" style="width: {{(card.availableCredit / card.creditLimit * 100)}}%">Available: {{(card.availableCredit / card.creditLimit * 100) | number:1}}%</div>' +
                  '          <div class="progress-bar progress-bar-warning" style="width: {{(card.outstandingBalance / card.creditLimit * 100)}}%">Used: {{(card.outstandingBalance / card.creditLimit * 100) | number:1}}%</div>' +
                  '        </div>' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();