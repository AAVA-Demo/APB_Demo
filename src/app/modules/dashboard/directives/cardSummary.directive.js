(function() {
  'use strict';
  angular.module('dashboard.module').directive('cardSummary', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="panel panel-default"><div class="panel-body"><h4>{{card.cardType}} {{card.cardNumber}}</h4><p><strong>Holder:</strong> {{card.cardHolderName}}</p><p><strong>Credit Limit:</strong> {{card.totalCreditLimit | currency}}</p><p><strong>Available:</strong> {{card.availableCredit | currency}}</p><p><strong>Outstanding:</strong> {{card.outstandingAmount | currency}}</p><p><strong>Monthly Spend:</strong> {{card.monthlySpend | currency}}</p><p><strong>Status:</strong> <span class="label" ng-class="{"label-success": card.status === "Active", "label-danger": card.status === "Blocked", "label-default": card.status === "Inactive"}">{{card.status}}</span></p></div></div>'
    };
  }]);
})();