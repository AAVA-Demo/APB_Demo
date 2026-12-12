(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('creditSummaryCard', [function() {
      return {
        restrict: 'E',
        scope: {
          summary: '='
        },
        template: '<div class="panel panel-primary">' +
                  '<div class="panel-heading"><h3 class="panel-title">Credit Summary</h3></div>' +
                  '<div class="panel-body">' +
                  '<table class="table table-condensed">' +
                  '<tr><td><strong>Total Cards:</strong></td><td>{{summary.cards.length}}</td></tr>' +
                  '<tr><td><strong>Total Credit Limit:</strong></td><td>${{summary.totalCreditLimit | number:0}}</td></tr>' +
                  '<tr><td><strong>Available Credit:</strong></td><td>${{summary.availableCredit | number:0}}</td></tr>' +
                  '<tr><td><strong>Outstanding Amount:</strong></td><td>${{summary.totalOutstanding | number:0}}</td></tr>' +
                  '<tr><td><strong>Monthly Spend:</strong></td><td>${{summary.monthlySpend | number:0}}</td></tr>' +
                  '<tr><td><strong>Last Updated:</strong></td><td>{{summary.lastUpdated | date:"short"}}</td></tr>' +
                  '</table>' +
                  '</div>' +
                  '</div>'
      };
    }]);
})();