(function() {
  'use strict';
  angular.module('app.cardManagement').component('cardComparison', {
    bindings: { comparison: '<' },
    template: `
      <div class="card">
        <div class="card-header bg-info text-white">
          <h5>Card Comparison</h5>
        </div>
        <div class="card-body">
          <div class="table-responsive comparison-table">
            <table class="table table-striped">
              <thead>
                <tr>
                  <th>Card Number</th>
                  <th>Total Spend</th>
                  <th>Avg Monthly Spend</th>
                  <th>Utilization %</th>
                </tr>
              </thead>
              <tbody>
                <tr ng-repeat="comp in $ctrl.comparison">
                  <td>{{comp.cardNumber}}</td>
                  <td>${{comp.totalSpend | number:2}}</td>
                  <td>${{comp.avgMonthlySpend | number:2}}</td>
                  <td>{{comp.utilizationPercent}}%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `
  });
})();