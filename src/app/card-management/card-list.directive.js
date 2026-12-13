(function() {
  'use strict';
  angular.module('cardManagement.module').directive('cardList', [function() {
    return {
      restrict: 'E',
      scope: { cards: '=', onSelect: '&' },
      template: '<div class="row"><div class="col-md-4" ng-repeat="card in cards"><div class="card-item" ng-click="onSelect({card: card})"><h4>{{card.cardType}} {{card.cardNumber}}</h4><p><strong>Credit Limit:</strong> ${{card.creditLimit | number:0}}</p><p><strong>Available:</strong> ${{card.availableCredit | number:0}}</p><p><strong>Outstanding:</strong> ${{card.outstandingAmount | number:0}}</p><p><strong>Status:</strong> {{card.status}}</p></div></div></div>'
    };
  }]);
})();