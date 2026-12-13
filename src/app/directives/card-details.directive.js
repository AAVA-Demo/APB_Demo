(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardDetails', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          selected: '=',
          onClick: '&'
        },
        template: '<div class="card-item" ng-class="{selected: selected}" ng-click="onClick()">' +
                  '  <div class="row">' +
                  '    <div class="col-xs-8">' +
                  '      <h4>{{card.cardType}}</h4>' +
                  '      <p><strong>{{card.bankName}}</strong></p>' +
                  '      <p class="card-number">**** **** **** {{card.cardNumber.slice(-4)}}</p>' +
                  '    </div>' +
                  '    <div class="col-xs-4 text-right">' +
                  '      <span class="card-status" ng-class="card.status.toLowerCase()">{{card.status}}</span>' +
                  '      <p style="margin-top: 10px;"><small>Exp: {{card.expiryDate}}</small></p>' +
                  '    </div>' +
                  '  </div>' +
                  '  <hr>' +
                  '  <div class="row">' +
                  '    <div class="col-xs-6">' +
                  '      <small>Credit Limit</small><br>' +
                  '      <strong>{{card.creditLimit | currency}}</strong>' +
                  '    </div>' +
                  '    <div class="col-xs-6">' +
                  '      <small>Available Credit</small><br>' +
                  '      <strong>{{card.availableCredit | currency}}</strong>' +
                  '    </div>' +
                  '  </div>' +
                  '  <div class="row" style="margin-top: 10px;">' +
                  '    <div class="col-xs-6">' +
                  '      <small>Monthly Spend</small><br>' +
                  '      <strong>{{card.monthlySpend | currency}}</strong>' +
                  '    </div>' +
                  '    <div class="col-xs-6">' +
                  '      <small>Outstanding</small><br>' +
                  '      <strong>{{card.outstandingAmount | currency}}</strong>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();