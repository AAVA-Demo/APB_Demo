(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardList', [function() {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        onSelect: '&',
        isSelected: '&',
        onViewDetails: '&'
      },
      template: '<div class="col-md-4" ng-repeat="card in cards"><div class="card-item" ng-class="{selected: isSelected({card: card})}" ng-click="onSelect({card: card})"><h4>{{card.cardType}} - {{card.issuer}}</h4><p><strong>{{card.cardNumber}}</strong></p><p>Credit Limit: ${{card.creditLimit | number:2}}</p><p>Available: ${{card.availableCredit | number:2}}</p><p>Balance: ${{card.currentBalance | number:2}}</p><div class="utilization-bar"><div class="utilization-fill" ng-style="{width: card.utilizationRate + \'%\'}"></div></div><p class="text-muted">Utilization: {{card.utilizationRate}}%</p><p ng-if="card.metadata"><small>{{card.metadata.benefits}}</small></p><button class="btn btn-sm btn-info" ng-click="onViewDetails({cardId: card.cardId}); $event.stopPropagation();">View Details</button></div></div>'
    };
  }]);
})();