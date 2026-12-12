(function() {
  'use strict';
  angular.module('app.cardManagement').component('cardDetail', {
    bindings: { card: '<', transactions: '<' },
    template: `
      <div class="card">
        <div class="card-header bg-primary text-white">
          <h5>{{$ctrl.card.cardType}} {{$ctrl.card.cardNumber}}</h5>
        </div>
        <div class="card-body">
          <div class="row">
            <div class="col-md-6">
              <p><strong>Issuer:</strong> {{$ctrl.card.issuer}}</p>
              <p><strong>Credit Limit:</strong> ${{$ctrl.card.creditLimit | number:2}}</p>
              <p><strong>Available Credit:</strong> ${{$ctrl.card.availableCredit | number:2}}</p>
            </div>
            <div class="col-md-6">
              <p><strong>Outstanding Amount:</strong> ${{$ctrl.card.outstandingAmount | number:2}}</p>
              <p><strong>Monthly Spend:</strong> ${{$ctrl.card.monthlySpend | number:2}}</p>
              <p><strong>Utilization:</strong> {{$ctrl.getUtilization()}}%</p>
            </div>
          </div>
          <hr>
          <h6>Monthly Spend Trends</h6>
          <div class="trend-chart" ng-if="$ctrl.card.trends.length > 0">
            <table class="table table-sm">
              <thead><tr><th>Month</th><th>Spend</th></tr></thead>
              <tbody>
                <tr ng-repeat="trend in $ctrl.card.trends | orderBy:'month'">
                  <td>{{trend.month}}</td>
                  <td>${{trend.spend | number:2}}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <hr>
          <h6>Recent Transactions</h6>
          <div class="table-responsive">
            <table class="table table-sm">
              <thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Amount</th></tr></thead>
              <tbody>
                <tr ng-repeat="txn in $ctrl.transactions | limitTo:5">
                  <td>{{txn.date}}</td>
                  <td>{{txn.merchant}}</td>
                  <td>{{txn.category}}</td>
                  <td>${{txn.amount | number:2}}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `,
    controller: function() {
      const ctrl = this;
      ctrl.getUtilization = function() {
        if (ctrl.card.creditLimit > 0) {
          return (((ctrl.card.creditLimit - ctrl.card.availableCredit) / ctrl.card.creditLimit) * 100).toFixed(2);
        }
        return 0;
      };
    }
  });
})();