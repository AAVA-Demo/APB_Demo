(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardDetails', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="panel panel-default card-details-panel" ng-click="selectCard()">' +
                  '  <div class="panel-heading">' +
                  '    <h5>{{card.cardType}}</h5>' +
                  '  </div>' +
                  '  <div class="panel-body">' +
                  '    <p><strong>{{card.cardNumber}}</strong></p>' +
                  '    <p>Credit Limit: <strong>{{card.creditLimit | currency}}</strong></p>' +
                  '    <p>Available: <strong>{{card.availableCredit | currency}}</strong></p>' +
                  '    <p>Outstanding: <strong>{{card.outstandingAmount | currency}}</strong></p>' +
                  '    <p><span class="label" ng-class="{"label-success": card.isActive, "label-danger": !card.isActive}">{{card.isActive ? "Active" : "Inactive"}}</span></p>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.selectCard = function() {
            if (scope.onSelect) {
              scope.onSelect();
            }
          };
        }
      };
    }]);
})();