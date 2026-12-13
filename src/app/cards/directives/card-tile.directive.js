(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardTile', [cardTile]);
  function cardTile() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="card-tile" ng-click="onSelect({cardId: card.cardId})">' +
                '  <div class="row">' +
                '    <div class="col-xs-8">' +
                '      <h4>{{card.cardType}}</h4>' +
                '      <p class="card-number">{{card.cardNumber}}</p>' +
                '      <p><small>{{card.issuer}}</small></p>' +
                '    </div>' +
                '    <div class="col-xs-4 text-right">' +
                '      <p><strong>Limit:</strong> ${{card.totalLimit | number:0}}</p>' +
                '      <p><strong>Balance:</strong> ${{card.outstandingBalance | number:0}}</p>' +
                '      <p><strong>Available:</strong> ${{card.availableCredit | number:0}}</p>' +
                '    </div>' +
                '  </div>' +
                '</div>'
    };
  }
})();