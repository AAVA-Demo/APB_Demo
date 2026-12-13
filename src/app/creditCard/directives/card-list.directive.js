(function() {
  'use strict';
  angular.module('creditCardModule').directive('cardList', ['CardManagementService', function(CardManagementService) {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        onSelect: '&'
      },
      template: '<div class="row"><div class="col-md-4 col-sm-6" ng-repeat="card in cards"><div class="panel panel-info" ng-click="selectCard(card.cardId)" style="cursor:pointer;"><div class="panel-heading"><h4>{{card.cardType}} - {{card.cardNumber}}</h4></div><div class="panel-body"><p><strong>Holder:</strong> {{card.cardHolderName}}</p><p><strong>Issuer:</strong> {{card.issuer}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit | currency:"₹":0}}</p><p><strong>Available:</strong> {{card.availableCredit | currency:"₹":0}}</p><p><strong>Outstanding:</strong> {{card.outstandingBalance | currency:"₹":0}}</p></div></div></div></div>',
      link: function(scope) {
        scope.selectCard = function(cardId) {
          scope.onSelect({cardId: cardId});
        };
      }
    };
  }]);
})();