(function() {
  'use strict';
  angular.module('creditCardApp').directive('dashboardSummary', [function() {
    return {
      restrict: 'E',
      scope: {
        cards: '='
      },
      template: '<div class="chart-container"><h3>Credit Cards Summary</h3><div class="row"><div class="col-md-4" ng-repeat="card in cards"><div class="card-item"><h4>{{card.cardType}} - {{card.issuer}}</h4><p><strong>{{card.cardNumber}}</strong></p><p>Credit Limit: ${{card.creditLimit | number:2}}</p><p>Available: ${{card.availableCredit | number:2}}</p><p>Balance: ${{card.currentBalance | number:2}}</p><div class="utilization-bar"><div class="utilization-fill" ng-style="{width: (card.currentBalance / card.creditLimit * 100) + \'%\'}"></div></div><p class="text-muted">Utilization: {{(card.currentBalance / card.creditLimit * 100).toFixed(1)}}%</p></div></div></div></div>'
    };
  }]);
})();