(function() {
  'use strict';
  angular.module('creditCardDashboard').directive('creditCardList', creditCardList);
  function creditCardList() {
    return {
      restrict: 'E',
      scope: {
        cards: '='
      },
      template: '<div class="row"><div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards track by card.cardId"><div class="card-item"><h5>{{card.cardHolderName}}</h5><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Type:</strong> {{card.cardType}}</p><p><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</p><p><strong>Available Credit:</strong> ${{card.availableCredit | number:2}}</p><p><strong>Outstanding:</strong> ${{card.outstandingAmount | number:2}}</p></div></div></div>'
    };
  }
})();