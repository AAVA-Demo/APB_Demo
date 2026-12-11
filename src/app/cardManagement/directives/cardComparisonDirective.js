(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardComparison', [function() {
    return {
      restrict: 'E',
      scope: {
        comparison: '='
      },
      template: '<div class="chart-container"><h3>Card Comparison</h3><table class="comparison-table table table-striped"><thead><tr><th>Card Type</th><th>Credit Limit</th><th>Utilization</th><th>Monthly Spend</th><th>Rewards Earned</th></tr></thead><tbody><tr ng-repeat="card in comparison.cards"><td>{{card.cardType}}</td><td>${{card.creditLimit | number:2}}</td><td>{{card.utilizationRate}}%</td><td>${{card.monthlySpend | number:2}}</td><td>{{card.rewardsEarned}} pts</td></tr></tbody></table></div>'
    };
  }]);
})();