(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .directive('creditCardTile', creditCardTile);
  function creditCardTile() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        isActive: '=',
        onSelect: '&'
      },
      template: '<div class="card-tile" ng-class="{active: isActive}" ng-click="selectCard()">' +
                '  <div class="card-number">{{card.cardNumber}}</div>' +
                '  <div class="card-type">{{card.cardType}} - {{card.issuer}}</div>' +
                '  <div class="card-status" ng-class="card.status.toLowerCase()">{{card.status}}</div>' +
                '  <div class="card-details">' +
                '    <div><strong>Credit Limit:</strong> {{card.creditLimit | currency:"₹":0}}</div>' +
                '    <div><strong>Available:</strong> {{card.availableCredit | currency:"₹":0}}</div>' +
                '    <div><strong>Outstanding:</strong> {{card.outstandingBalance | currency:"₹":0}}</div>' +
                '    <div><strong>This Month:</strong> {{card.currentMonthSpend | currency:"₹":0}}</div>' +
                '    <div><strong>Expires:</strong> {{card.expiryDate}}</div>' +
                '  </div>' +
                '</div>',
      link: function(scope) {
        scope.selectCard = function() {
          scope.onSelect({ cardId: scope.card.cardId });
        };
      }
    };
  }
})();