(function() {
  'use strict';
  angular.module('cardManagement.module').directive('cardComparison', [function() {
    return {
      restrict: 'E',
      scope: { comparison: '=' },
      template: '<div class="chart-container"><h3>Card Comparison</h3><p><strong>Total Credit Limit:</strong> ${{comparison.comparisonMetrics.totalCreditLimit | number:0}}</p><p><strong>Total Available Credit:</strong> ${{comparison.comparisonMetrics.totalAvailableCredit | number:0}}</p><p><strong>Total Outstanding:</strong> ${{comparison.comparisonMetrics.totalOutstanding | number:0}}</p><table class="table table-bordered"><thead><tr><th>Card</th><th>Credit Limit</th><th>Available</th><th>Outstanding</th></tr></thead><tbody><tr ng-repeat="card in comparison.cards"><td>{{card.cardType}} {{card.cardNumber}}</td><td>${{card.creditLimit | number:0}}</td><td>${{card.availableCredit | number:0}}</td><td>${{card.outstandingAmount | number:0}}</td></tr></tbody></table></div>'
    };
  }]);
})();