(function() {
  'use strict';
  angular.module('creditCardModule').directive('cardComparison', ['cardDataService', function(cardDataService) {
    return {
      restrict: 'E',
      scope: {},
      template: '<div class="panel panel-default"><div class="panel-heading"><h4>Card Comparison</h4></div><div class="panel-body"><table class="table table-striped"><thead><tr><th>Card</th><th>Credit Limit</th><th>Available</th><th>Monthly Spend</th></tr></thead><tbody><tr ng-repeat="card in cards track by card.cardId"><td>{{card.cardType}} {{card.cardNumber}}</td><td>{{card.creditLimit | currency:"₹":0}}</td><td>{{card.availableCredit | currency:"₹":0}}</td><td>{{card.monthlySpend | currency:"₹":0}}</td></tr></tbody></table></div></div>',
      link: function(scope) {
        cardDataService.getAllCards().then(function(cards) {
          scope.cards = cards;
        });
      }
    };
  }]);
})();