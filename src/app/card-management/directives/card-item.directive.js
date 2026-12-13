(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardItem', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="panel panel-default card-item" ng-click="selectCard()" style="cursor: pointer;">' +
                '  <div class="panel-heading">' +
                '    <h4>{{card.cardType}}</h4>' +
                '  </div>' +
                '  <div class="panel-body">' +
                '    <p><strong>{{card.cardNumber}}</strong></p>' +
                '    <p>{{card.issuerBank}}</p>' +
                '    <p><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:2}}</p>' +
                '    <p><strong>Available:</strong> ₹{{card.availableCredit | number:2}}</p>' +
                '    <p><strong>Outstanding:</strong> ₹{{card.outstandingAmount | number:2}}</p>' +
                '    <span class="label" ng-class="{' + "'label-success': card.status === 'Active', 'label-danger': card.status === 'Blocked', 'label-warning': card.status === 'Expired'" + '}">{{card.status}}</span>' +
                '  </div>' +
                '</div>',
      link: function(scope, element, attrs) {
        scope.selectCard = function() {
          scope.onSelect();
        };
      }
    };
  }]);
})();