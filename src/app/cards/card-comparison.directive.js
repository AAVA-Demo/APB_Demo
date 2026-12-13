(function() {
  'use strict';
  angular.module('cardManagementModule').directive('cardComparison', ['MetricsCalculatorService', function(MetricsCalculatorService) {
    return {
      restrict: 'E',
      scope: {
        cards: '='
      },
      template: '<div class="table-responsive"><table class="table table-bordered table-striped"><thead><tr><th>Card</th><th>Credit Limit</th><th>Outstanding</th><th>Available</th><th>Utilization %</th></tr></thead><tbody><tr ng-repeat="card in cards"><td>{{card.cardType}} - {{card.cardNumber}}</td><td>{{card.creditLimit | currency}}</td><td>{{card.outstandingAmount | currency}}</td><td>{{card.availableCredit | currency}}</td><td>{{calculateUtilization(card)}}%</td></tr></tbody></table></div>',
      link: function(scope, element, attrs) {
        scope.calculateUtilization = function(card) {
          return MetricsCalculatorService.calculateUtilizationRate(card.outstandingAmount, card.creditLimit);
        };
      }
    };
  }]);
})();