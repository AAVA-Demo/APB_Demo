(function() {
  'use strict';
  angular.module('app.cardManagement')
    .directive('cardDetail', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: '<div class="panel panel-default"><div class="panel-heading"><h4>{{card.cardType}} - {{card.cardNumber}}</h4></div><div class="panel-body"><div class="row"><div class="col-md-6"><p><strong>Card Holder:</strong> {{card.cardHolderName}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit | currency:"₹":0}}</p><p><strong>Available Credit:</strong> {{card.availableCredit | currency:"₹":0}}</p></div><div class="col-md-6"><p><strong>Outstanding:</strong> {{card.outstandingAmount | currency:"₹":0}}</p><p><strong>Monthly Spend:</strong> {{card.monthlySpend | currency:"₹":0}}</p><p><strong>Status:</strong> <span class="card-status" ng-class="{active: card.status === \'Active\'}">{{card.status}}</span></p></div></div></div></div>'
      };
    }]);
})();