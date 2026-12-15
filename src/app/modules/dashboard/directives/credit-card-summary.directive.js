(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .directive('creditCardSummary', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: '<div class="card-summary">' +
          '<h4>{{card.cardType}} - {{card.cardNumber}}</h4>' +
          '<div class="row">' +
          '<div class="col-xs-6 col-md-3"><div class="kpi-box"><div class="kpi-value">${{card.monthlySpend | number:2}}</div><div class="kpi-label">Monthly Spend</div></div></div>' +
          '<div class="col-xs-6 col-md-3"><div class="kpi-box"><div class="kpi-value">${{card.creditLimit | number:2}}</div><div class="kpi-label">Credit Limit</div></div></div>' +
          '<div class="col-xs-6 col-md-3"><div class="kpi-box"><div class="kpi-value">${{card.availableCredit | number:2}}</div><div class="kpi-label">Available Credit</div></div></div>' +
          '<div class="col-xs-6 col-md-3"><div class="kpi-box"><div class="kpi-value">${{card.outstandingAmount | number:2}}</div><div class="kpi-label">Outstanding</div></div></div>' +
          '</div>' +
          '<p class="text-muted" style="margin-top:10px;"><small>Due Date: {{card.dueDate | date:"MMM dd, yyyy"}}</small></p>' +
          '</div>'
      };
    }]);
})();