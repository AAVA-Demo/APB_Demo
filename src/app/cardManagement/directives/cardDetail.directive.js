(function() {
  'use strict';
  angular.module('cardManagement.module')
    .directive('cardDetail', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: `
          <div class="card-detail-panel" ng-if="card">
            <div class="panel panel-primary">
              <div class="panel-heading">
                <h3 class="panel-title">{{card.cardName}} - {{card.cardNumber}}</h3>
              </div>
              <div class="panel-body">
                <div class="row">
                  <div class="col-md-6">
                    <h4>Card Information</h4>
                    <table class="table table-bordered">
                      <tr><td><strong>Card Type</strong></td><td>{{card.cardType}}</td></tr>
                      <tr><td><strong>Issuer</strong></td><td>{{card.issuer}}</td></tr>
                      <tr><td><strong>Status</strong></td><td><span class="label" ng-class="{'label-success': card.status === 'Active', 'label-danger': card.status === 'Blocked', 'label-default': card.status === 'Inactive'}">{{card.status}}</span></td></tr>
                      <tr><td><strong>Due Date</strong></td><td>{{card.dueDate | date:'mediumDate'}}</td></tr>
                    </table>
                  </div>
                  <div class="col-md-6">
                    <h4>Financial Summary</h4>
                    <table class="table table-bordered">
                      <tr><td><strong>Credit Limit</strong></td><td>₹{{card.creditLimit | number:2}}</td></tr>
                      <tr><td><strong>Available Credit</strong></td><td>₹{{card.availableCredit | number:2}}</td></tr>
                      <tr><td><strong>Outstanding Balance</strong></td><td>₹{{card.outstandingBalance | number:2}}</td></tr>
                      <tr><td><strong>Current Month Spend</strong></td><td>₹{{card.currentMonthSpend | number:2}}</td></tr>
                      <tr><td><strong>Utilization</strong></td><td>{{card.utilizationPercentage}}%</td></tr>
                    </table>
                  </div>
                </div>
                <div class="row" ng-if="card.spendAnalysis">
                  <div class="col-md-12">
                    <h4>Spending Analysis</h4>
                    <p><strong>Transaction Count:</strong> {{card.spendAnalysis.transactionCount}}</p>
                    <p><strong>Last Transaction:</strong> {{card.spendAnalysis.lastTransactionDate | date:'medium'}}</p>
                    <h5>Category Breakdown</h5>
                    <table class="table table-striped">
                      <thead>
                        <tr><th>Category</th><th>Amount</th></tr>
                      </thead>
                      <tbody>
                        <tr ng-repeat="cat in card.spendAnalysis.categoryBreakdown">
                          <td>{{cat.category}}</td>
                          <td>₹{{cat.amount | number:2}}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `
      };
    }]);
})();