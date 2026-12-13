(function() {
  'use strict';
  angular.module('cardManagementModule').directive('cardGrid', ['CardService', function(CardService) {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        onSelect: '&'
      },
      template: '<div class="row"><div class="col-md-4 col-sm-6 col-xs-12" ng-repeat="card in cards"><div class="panel panel-default card-panel" ng-click="selectCard(card)"><div class="panel-body"><h4>{{card.cardType}} - {{card.cardNumber}}</h4><p><strong>Issuer:</strong> {{card.issuer}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Available:</strong> {{card.availableCredit | currency}}</p><p><strong>Outstanding:</strong> {{card.outstandingAmount | currency}}</p></div></div></div></div>',
      link: function(scope, element, attrs) {
        scope.selectCard = function(card) {
          scope.onSelect({ card: card });
        };
      }
    };
  }]);
})();