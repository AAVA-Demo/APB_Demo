(function() {
  'use strict';
  angular.module('app.multicard').directive('cardTile', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="card-tile"><div class="card-header"><span class="card-type">{{card.cardType}}</span><span class="card-status" ng-class="{\"status-active\": card.status === \"Active\"}">{{card.status}}</span></div><div class="card-number">{{card.cardNumber}}</div><div class="card-holder">{{card.cardHolderName}}</div><div class="card-spend"><strong>Current Month Spend:</strong> ₹{{card.currentMonthSpend | number:2}}</div><div class="card-limit"><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:2}}</div><div class="card-available"><strong>Available:</strong> ₹{{card.availableCredit | number:2}}</div><a href="#/multicard/{{card.cardId}}" class="btn btn-primary btn-sm">View Details</a></div>',
      link: function(scope) {
      }
    };
  }]);
})();