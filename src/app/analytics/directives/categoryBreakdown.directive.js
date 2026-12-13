(function() {
  'use strict';
  angular.module('analytics.module')
    .directive('categoryBreakdown', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          onFilter: '&'
        },
        template: `
          <div class="category-breakdown-panel">
            <h4>Category Breakdown</h4>
            <table class="table table-striped table-hover">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Percentage</th>
                  <th>Transactions</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr ng-repeat="cat in data.categoryBreakdown">
                  <td>{{cat.categoryName}}</td>
                  <td>₹{{cat.amount | number:2}}</td>
                  <td>{{cat.percentage}}%</td>
                  <td>{{cat.transactionCount}}</td>
                  <td><button class="btn btn-xs btn-info" ng-click="onFilter({category: cat.categoryName})">Filter</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      };
    }]);
})();