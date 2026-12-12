(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .directive('creditSummary', creditSummary);
  creditSummary.$inject = ['CreditCardService'];
  function creditSummary(CreditCardService) {
    return {
      restrict: 'E',
      scope: {},
      template: '<div class="kpi-card"><h3>Credit Cards Summary</h3><div ng-repeat="card in cards" class="card-summary-item"><strong>{{card.cardType}}</strong> - Available: {{card.availableCredit | currency:"₹"}}</div></div>',
      link: function(scope) {
        CreditCardService.getKPIData().then(function(data) {
          scope.cards = data.cards;
        });
      }
    };
  }
})();