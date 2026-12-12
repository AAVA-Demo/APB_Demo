(function() {
  'use strict';
  angular.module('creditCardModule').directive('cardDetailsCard', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="card-item"><h4>{{card.cardType}} - {{card.issuer}}</h4><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</p><p><strong>Available Credit:</strong> ${{card.availableCredit | number:2}}</p><p><strong>Current Balance:</strong> ${{card.currentBalance | number:2}}</p><p><strong>Status:</strong> <span class="label" ng-class="{\"label-success\": card.status === \"Active\", \"label-danger\": card.status === \"Blocked\", \"label-default\": card.status === \"Inactive\"}">{{card.status}}</span></p></div>'
    };
  }]);
})();