(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardListItem', [cardListItem]);
  function cardListItem() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="card-item" ng-click="selectCard()">' +
                '  <div class="row">' +
                '    <div class="col-xs-8">' +
                '      <h5 class="card-number">{{card.cardType}} {{card.cardNumber}}</h5>' +
                '    </div>' +
                '    <div class="col-xs-4 text-right">' +
                '      <span class="label label-info">{{card.monthlySpend | currency}}</span>' +
                '    </div>' +
                '  </div>' +
                '  <div class="row">' +
                '    <div class="col-xs-6">' +
                '      <small>Limit: {{card.creditLimit | currency}}</small>' +
                '    </div>' +
                '    <div class="col-xs-6 text-right">' +
                '      <small>Available: {{card.availableCredit | currency}}</small>' +
                '    </div>' +
                '  </div>' +
                '</div>',
      link: function(scope, element, attrs) {
        scope.selectCard = function() {
          scope.onSelect({card: scope.card});
        };
      }
    };
  }
})();