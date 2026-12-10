(function() {
  'use strict';
  angular.module('creditcard.dashboard').directive('creditcardSummary', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="panel panel-info"><div class="panel-heading"><h4>{{card.cardName}} <small>****{{card.last4Digits}}</small></h4></div><div class="panel-body"><div class="row"><div class="col-xs-6"><strong>Credit Limit:</strong><br>₹{{card.creditLimit | number:0}}</div><div class="col-xs-6"><strong>Available:</strong><br>₹{{card.availableCredit | number:0}}</div></div><div class="row" style="margin-top:10px"><div class="col-xs-6"><strong>Outstanding:</strong><br>₹{{card.outstandingAmount | number:0}}</div><div class="col-xs-6"><strong>Monthly Spend:</strong><br>₹{{card.monthlySpend | number:0}}</div></div></div></div>'
    };
  }]);
})();