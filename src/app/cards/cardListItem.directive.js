(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardListItem', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="panel panel-default card-item" ng-click="selectCard()" style="cursor:pointer;">' +
                '  <div class="panel-heading"><strong>{{card.cardName}}</strong></div>' +
                '  <div class="panel-body">' +
                '    <p><strong>Type:</strong> {{card.cardType}}</p>' +
                '    <p><strong>Card Number:</strong> {{card.cardNumber}}</p>' +
                '    <p><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:2}}</p>' +
                '    <p><strong>Balance:</strong> ₹{{card.currentBalance | number:2}}</p>' +
                '    <p><strong>Status:</strong> <span class="label" ng-class="{' + "'label-success': card.status === 'Active', 'label-danger': card.status === 'Blocked', 'label-warning': card.status === 'Inactive'}" + '">{{card.status}}</span></p>' +
                '  </div>' +
                '</div>',
      link: function(scope, element, attrs) {
        scope.selectCard = function() {
          scope.onSelect({ card: scope.card });
        };
      }
    };
  }]);
})();