(function() {
  'use strict';
  angular.module('spendingAnalytics').directive('categoryBreakdown', categoryBreakdown);
  function categoryBreakdown() {
    return {
      restrict: 'E',
      scope: {
        analytics: '='
      },
      template: '<div class="chart-wrapper"><h4>Category Breakdown</h4><table class="breakdown-table"><thead><tr><th>Category</th><th>Amount</th><th>Percentage</th><th>Transactions</th></tr></thead><tbody><tr ng-repeat="cat in analytics.categoryBreakdown track by cat.category"><td>{{cat.category}}</td><td>${{cat.totalAmount | number:2}}</td><td>{{cat.percentage}}%</td><td>{{cat.transactionCount}}</td></tr></tbody></table><p style="margin-top: 15px;"><strong>Total Spend:</strong> ${{analytics.totalSpend | number:2}}</p><p><strong>Top Category:</strong> {{analytics.topCategory}}</p></div>'
    };
  }
})();