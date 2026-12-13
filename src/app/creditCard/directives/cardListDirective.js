(function() {
  'use strict';
  angular.module('creditCardModule').directive('cardList', [function() {
    return {
      restrict: 'E',
      scope: {
        cards: '='
      },
      template: '<div class="row"><div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards track by card.cardId"><div class="card-item panel panel-default"><div class="panel-heading"><h4>{{card.cardType}} - {{card.issuer}}</h4></div><div class="panel-body"><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</p><p><strong>Current Balance:</strong> ${{card.currentBalance | number:2}}</p><p><strong>Available Credit:</strong> ${{card.availableCredit | number:2}}</p><a href="#/cards/{{card.cardId}}" class="btn btn-primary btn-sm">View Details</a></div></div></div></div>'
    };
  }]);
})();