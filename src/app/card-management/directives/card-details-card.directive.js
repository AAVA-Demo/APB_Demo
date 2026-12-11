angular.module('app.cardManagement').directive('cardDetailsCard', [function() {
  return {
    restrict: 'A',
    scope: {
      cardData: '=',
      cardMetrics: '='
    },
    template: `
      <div class="card p-4">
        <h4 class="mb-4">Card Details</h4>
        <div class="row">
          <div class="col-md-6 mb-3">
            <strong>Card Type:</strong> {{cardData.cardType}}
          </div>
          <div class="col-md-6 mb-3">
            <strong>Issuer:</strong> {{cardData.issuer}}
          </div>
          <div class="col-md-6 mb-3">
            <strong>Card Number:</strong> ****{{cardData.cardNumber}}
          </div>
          <div class="col-md-6 mb-3">
            <strong>Status:</strong> <span class="badge badge-success">{{cardData.status}}</span>
          </div>
        </div>
        <hr>
        <h5 class="mb-3">Financial Metrics</h5>
        <div class="row">
          <div class="col-md-6 mb-3">
            <strong>Credit Limit:</strong> ₹{{cardData.creditLimit | number:0}}
          </div>
          <div class="col-md-6 mb-3">
            <strong>Available Credit:</strong> ₹{{cardData.availableCredit | number:0}}
          </div>
          <div class="col-md-6 mb-3">
            <strong>Outstanding Amount:</strong> ₹{{cardData.outstandingAmount | number:0}}
          </div>
          <div class="col-md-6 mb-3">
            <strong>Monthly Spend:</strong> ₹{{cardData.monthlySpend | number:0}}
          </div>
          <div class="col-md-6 mb-3">
            <strong>Utilization Rate:</strong> {{cardMetrics.utilizationRate}}%
          </div>
        </div>
      </div>
    `
  };
}]);