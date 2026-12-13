(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-tile" ng-click="onSelect({card: card})"><div class="row"><div class="col-xs-8"><strong>{{card.cardType}}</strong><br><span class="text-muted">{{card.cardNumber}}</span></div><div class="col-xs-4 text-right"><div class="kpi-label">Available</div><div>{{card.availableCredit | currency}}</div></div></div></div>'
      };
    }]);
})();