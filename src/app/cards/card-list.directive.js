(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardList', ['CardDataService', 'EncryptionService', function(CardDataService, EncryptionService) {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="card-tile" ng-class="{blocked: card.status === \'Blocked\', expired: card.status === \'Expired\'}">' +
                '  <h4>{{card.bankName}} - {{card.cardType}}</h4>' +
                '  <div class="card-number">{{card.cardNumber}}</div>' +
                '  <div class="card-detail"><strong>Card Holder:</strong> {{card.cardHolderName}}</div>' +
                '  <div class="card-detail"><strong>Total Limit:</strong> {{card.totalLimit | currency:"₹":0}}</div>' +
                '  <div class="card-detail"><strong>Available Credit:</strong> {{card.availableCredit | currency:"₹":0}}</div>' +
                '  <div class="card-detail"><strong>Outstanding:</strong> {{card.outstandingAmount | currency:"₹":0}}</div>' +
                '  <div class="card-detail"><strong>Monthly Spend:</strong> {{card.monthlySpend | currency:"₹":0}}</div>' +
                '  <div class="card-detail"><strong>Expiry:</strong> {{card.expiryDate}}</div>' +
                '  <div class="card-detail"><span class="status-badge" ng-class="{active: card.status === \'Active\', blocked: card.status === \'Blocked\', expired: card.status === \'Expired\'}">{{card.status}}</span></div>' +
                '  <button class="btn btn-primary btn-sm" ng-click="onSelect({card: card})">View Analysis</button>' +
                '</div>'
    };
  }]);
})();