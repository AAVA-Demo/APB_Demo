(function() {
  'use strict';
  angular.module('app.dashboard')
    .directive('creditCardSummary', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: '<div class="card-summary">' +
          '<div class="card-header">' +
          '<h4>{{card.cardName}}</h4>' +
          '<span class="card-type">{{card.cardType}}</span>' +
          '</div>' +
          '<div class="card-number">{{card.cardNumber}}</div>' +
          '<div class="card-details">' +
          '<div class="detail-item">' +
          '<span class="label">Credit Limit:</span>' +
          '<span class="value">{{card.creditLimit | customCurrency}}</span>' +
          '</div>' +
          '<div class="detail-item">' +
          '<span class="label">Available Credit:</span>' +
          '<span class="value">{{card.availableCredit | customCurrency}}</span>' +
          '</div>' +
          '<div class="detail-item">' +
          '<span class="label">Outstanding:</span>' +
          '<span class="value">{{card.outstandingAmount | customCurrency}}</span>' +
          '</div>' +
          '</div>' +
          '</div>'
      };
    }]);
})();