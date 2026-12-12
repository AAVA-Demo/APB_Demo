(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('categoryBreakdown', [function() {
      return {
        restrict: 'E',
        scope: {
          categories: '='
        },
        template: '<div class="panel panel-default">' +
                  '<div class="panel-heading"><h3 class="panel-title">Category-Wise Spending</h3></div>' +
                  '<div class="panel-body">' +
                  '<table class="table table-striped">' +
                  '<thead>' +
                  '<tr><th>Category</th><th>Total Amount</th><th>Transactions</th><th>Percentage</th></tr>' +
                  '</thead>' +
                  '<tbody>' +
                  '<tr ng-repeat="cat in categories | orderBy:\"-totalAmount\"">' +
                  '<td><span class="badge" style="background-color:{{cat.color}};"></span> {{cat.category}}</td>' +
                  '<td>${{cat.totalAmount | number:0}}</td>' +
                  '<td>{{cat.transactionCount}}</td>' +
                  '<td>{{cat.percentage}}%</td>' +
                  '</tr>' +
                  '</tbody>' +
                  '</table>' +
                  '</div>' +
                  '</div>'
      };
    }]);
})();