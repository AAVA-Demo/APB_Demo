(function() {
  'use strict';
  angular.module('cardManagement').directive('cardDetailCard', function() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="panel panel-default"><div class="panel-heading"><h3>{{card.bankName}} - {{card.cardType}}</h3></div><div class="panel-body"><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Card Holder:</strong> {{card.cardHolderName}}</p><p><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:2}}</p><p><strong>Current Balance:</strong> ₹{{card.currentBalance | number:2}}</p><p><strong>Available Credit:</strong> ₹{{card.availableCredit | number:2}}</p><p><strong>Outstanding Amount:</strong> ₹{{card.outstandingAmount | number:2}}</p><p><strong>Due Date:</strong> {{card.dueDate | date:"dd MMM yyyy"}}</p><p><strong>Status:</strong> <span class="label" ng-class="{\"label-success\": card.status === \"Active\", \"label-danger\": card.status !== \"Active\"}">{{card.status}}</span></p></div></div>'
    };
  });
})();