(function() {
  'use strict';
  angular.module('app.dashboard')
  .directive('creditCardList', [function() {
    return {
      restrict: 'E',
      scope: {
        cards: '='
      },
      template: '<div><div class="card-item" ng-repeat="card in cards"><div class="row"><div class="col-md-4"><strong>{{card.cardName}}</strong><br><small>{{card.cardType}} ****{{card.cardLast4}}</small></div><div class="col-md-2"><small>Credit Limit</small><br><strong>₹{{card.creditLimit | number:0}}</strong></div><div class="col-md-2"><small>Available</small><br><strong class="text-success">₹{{card.availableCredit | number:0}}</strong></div><div class="col-md-2"><small>Outstanding</small><br><strong class="text-danger">₹{{card.outstandingAmount | number:0}}</strong></div><div class="col-md-2"><small>Due Date</small><br><strong>{{card.dueDate | date:"dd MMM yyyy"}}</strong></div></div></div></div>'
    };
  }]);
})();