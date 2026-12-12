angular.module('dashboardModule')
  .directive('cardList', [function() {
    return {
      restrict: 'E',
      scope: {
        cards: '='
      },
      template: '<div class="row"><div class="col-md-4" ng-repeat="card in cards track by card.cardId"><div class="card-tile"><h4>{{card.cardType}} {{card.cardNumber}}</h4><div class="card-detail"><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:0}}</div><div class="card-detail"><strong>Available:</strong> ₹{{card.availableCredit | number:0}}</div><div class="card-detail"><strong>Outstanding:</strong> ₹{{card.outstandingAmount | number:0}}</div><div class="card-detail"><strong>Monthly Spend:</strong> ₹{{card.monthlySpend | number:0}}</div></div></div></div>'
    };
  }]);