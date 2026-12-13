(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardDetails', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          analysis: '='
        },
        template: '<div class="card-details-container">' +
                  '  <div class="panel panel-primary">' +
                  '    <div class="panel-heading"><h4>Card Information</h4></div>' +
                  '    <div class="panel-body">' +
                  '      <p><strong>Card Number:</strong> {{card.cardNumber}}</p>' +
                  '      <p><strong>Card Holder:</strong> {{card.cardHolderName}}</p>' +
                  '      <p><strong>Card Type:</strong> {{card.cardType}}</p>' +
                  '      <p><strong>Issuer:</strong> {{card.issuer}}</p>' +
                  '      <p><strong>Expiry:</strong> {{card.expiryDate}}</p>' +
                  '      <p><strong>Credit Limit:</strong> {{card.creditLimit | currency:"₹":0}}</p>' +
                  '      <p><strong>Available Credit:</strong> {{card.availableCredit | currency:"₹":0}}</p>' +
                  '      <p><strong>Outstanding:</strong> {{card.outstandingAmount | currency:"₹":0}}</p>' +
                  '      <p><strong>Status:</strong> <span class="label label-success">{{card.status}}</span></p>' +
                  '    </div>' +
                  '  </div>' +
                  '  <div class="panel panel-info" ng-if="analysis">' +
                  '    <div class="panel-heading"><h4>Spend Analysis</h4></div>' +
                  '    <div class="panel-body">' +
                  '      <p><strong>Monthly Spend:</strong> {{analysis.monthlySpend | currency:"₹":0}}</p>' +
                  '      <p><strong>Yearly Spend:</strong> {{analysis.yearlySpend | currency:"₹":0}}</p>' +
                  '      <p><strong>Utilization:</strong> {{analysis.utilizationPercentage}}%</p>' +
                  '      <p><strong>Last Transaction:</strong> {{analysis.lastTransactionDate | date:"short"}}</p>' +
                  '      <h5>Category Breakdown:</h5>' +
                  '      <ul>' +
                  '        <li ng-repeat="cat in analysis.categoryBreakdown">{{cat.category}}: {{cat.amount | currency:"₹":0}}</li>' +
                  '      </ul>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();