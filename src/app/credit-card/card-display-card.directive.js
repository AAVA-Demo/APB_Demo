(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardDisplayCard', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="panel panel-default card-display" ng-click="selectCard()" style="cursor:pointer;">' +
                '  <div class="panel-body">' +
                '    <h4>{{card.cardType}}</h4>' +
                '    <p class="text-muted">{{card.cardNumber}}</p>' +
                '    <hr>' +
                '    <p><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:0}}</p>' +
                '    <p><strong>Available:</strong> ₹{{card.availableBalance | number:0}}</p>' +
                '    <p><strong>Outstanding:</strong> ₹{{card.outstandingAmount | number:0}}</p>' +
                '  </div>' +
                '</div>',
      link: function(scope) {
        scope.selectCard = function() {
          scope.onSelect();
        };
      }
    };
  }]);
})();