(function() {
  'use strict';
  angular.module('creditCard.managementModule')
    .directive('cardComparisonPanel', [function() {
      return {
        restrict: 'E',
        scope: {
          selectedCards: '=',
          onClose: '&'
        },
        template: '<div class="comparison-panel"><h3>Card Comparison <button class="btn btn-sm btn-default pull-right" ng-click="onClose()">Close</button></h3><table class="table table-bordered"><thead><tr><th>Metric</th><th ng-repeat="card in selectedCards">{{ card.cardType }} {{ card.cardNumber }}</th></tr></thead><tbody><tr><td>Credit Limit</td><td ng-repeat="card in selectedCards">₹{{ card.creditLimit | number:0 }}</td></tr><tr><td>Available Credit</td><td ng-repeat="card in selectedCards">₹{{ card.availableCredit | number:0 }}</td></tr><tr><td>Outstanding</td><td ng-repeat="card in selectedCards">₹{{ card.outstandingAmount | number:0 }}</td></tr><tr><td>Monthly Spend</td><td ng-repeat="card in selectedCards">₹{{ card.monthlySpend | number:0 }}</td></tr><tr><td>Utilization Rate</td><td ng-repeat="card in selectedCards">{{ ((card.outstandingAmount / card.creditLimit) * 100).toFixed(2) }}%</td></tr></tbody></table></div>'
      };
    }]);
})();