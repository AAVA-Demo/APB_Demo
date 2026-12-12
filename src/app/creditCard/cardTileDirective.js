(function() {
  'use strict';
  angular.module('creditCardModule').directive('cardTile', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="card-tile" ng-click="selectCard()"><h4>{{card.cardName}}</h4><div class="card-number">{{card.cardNumber}}</div><div class="metrics"><div class="metric"><div class="metric-label">Limit</div><div class="metric-value">${{card.creditLimit.toFixed(0)}}</div></div><div class="metric"><div class="metric-label">Available</div><div class="metric-value">${{card.availableCredit.toFixed(0)}}</div></div><div class="metric"><div class="metric-label">Utilization</div><div class="metric-value">{{card.utilizationPercent}}%</div></div></div></div>',
      link: function(scope) {
        scope.selectCard = function() {
          scope.onSelect({ card: scope.card });
        };
      }
    };
  }]);
})();