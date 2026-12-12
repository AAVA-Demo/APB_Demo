(function() {
  'use strict';
  angular.module('cardManagementModule').directive('cardTile', function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="card-tile panel panel-info"><div class="panel-heading"><h4>{{card.cardName}}</h4></div><div class="panel-body"><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Type:</strong> {{card.cardType}}</p><p><strong>Credit Limit:</strong> ₹{{card.creditLimit | number}}</p><p><strong>Available:</strong> ₹{{card.availableCredit | number}}</p><p><strong>Outstanding:</strong> ₹{{card.outstandingBalance | number}}</p><p><strong>This Month:</strong> ₹{{card.currentMonthSpend | number}}</p><button class="btn btn-primary btn-sm" ng-click="onSelect({card: card})">View Details</button></div></div>'
    };
  });
})();