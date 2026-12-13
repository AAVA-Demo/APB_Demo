(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardDetail', function() {
      return {
        restrict: 'E',
        scope: {
          analysis: '='
        },
        template: '<div ng-if="analysis">' +
          '<div class="card-item">' +
          '<h3>{{ analysis.card.cardType }} {{ analysis.card.cardNumber }}</h3>' +
          '<div class="row">' +
          '<div class="col-xs-6 col-sm-3"><strong>Limit:</strong> ₹{{ analysis.card.cardLimit | number }}</div>' +
          '<div class="col-xs-6 col-sm-3"><strong>Available:</strong> ₹{{ analysis.card.availableCredit | number }}</div>' +
          '<div class="col-xs-6 col-sm-3"><strong>Outstanding:</strong> ₹{{ analysis.card.outstandingBalance | number }}</div>' +
          '<div class="col-xs-6 col-sm-3"><strong>Status:</strong> <span class="card-status" ng-class="{\"status-active\": analysis.card.status === \"Active\", \"status-blocked\": analysis.card.status === \"Blocked\"}">{{ analysis.card.status }}</span></div>' +
          '</div>' +
          '</div>' +
          '<div class="chart-container">' +
          '<h4>Spending Analysis</h4>' +
          '<p><strong>Total Spend:</strong> ₹{{ analysis.totalSpend | number }}</p>' +
          '<p><strong>Transactions:</strong> {{ analysis.transactionCount }}</p>' +
          '<h5>Category Breakdown</h5>' +
          '<table class="table table-striped">' +
          '<thead><tr><th>Category</th><th>Amount</th><th>Percentage</th></tr></thead>' +
          '<tbody>' +
          '<tr ng-repeat="cat in analysis.categoryBreakdown | orderBy:\"-totalSpend\"">' +
          '<td>{{ cat.category }}</td>' +
          '<td>₹{{ cat.totalSpend | number }}</td>' +
          '<td>{{ cat.percentage }}%</td>' +
          '</tr>' +
          '</tbody>' +
          '</table>' +
          '</div>' +
          '</div>'
      };
    });
})();