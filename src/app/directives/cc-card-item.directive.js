(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('ccCardItem', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: `
          <div class="panel panel-default card-item">
            <div class="panel-heading">
              <h4 class="panel-title">{{ card.cardType }} - {{ card.issuer }}</h4>
            </div>
            <div class="panel-body">
              <p><strong>Card Number:</strong> {{ card.cardNumber }}</p>
              <p><strong>Credit Limit:</strong> ₹{{ card.creditLimit | number:2 }}</p>
              <p><strong>Current Balance:</strong> ₹{{ card.currentBalance | number:2 }}</p>
              <p><strong>Available Credit:</strong> ₹{{ card.availableCredit | number:2 }}</p>
              <p><strong>Expiry:</strong> {{ card.expiryDate }}</p>
              <div ng-if="card.spendPercentage">
                <p><strong>Monthly Spend:</strong> ₹{{ card.monthlySpend | number:2 }} ({{ card.spendPercentage }}% of total)</p>
              </div>
            </div>
          </div>
        `
      };
    }]);
})();