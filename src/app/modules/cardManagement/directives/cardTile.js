(function() {
  'use strict';
  angular.module('cardManagementModule')
    .directive('cardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="panel panel-default card-tile" ng-click="selectCard()">' +
                  '<div class="panel-body">' +
                  '<h4>{{card.cardType}} - {{card.issuer}}</h4>' +
                  '<p><strong>Card Number:</strong> {{card.cardNumber}}</p>' +
                  '<p><strong>Credit Limit:</strong> ${{card.creditLimit | number:0}}</p>' +
                  '<p><strong>Available:</strong> ${{card.availableCredit | number:0}}</p>' +
                  '<p><strong>Outstanding:</strong> ${{card.outstanding | number:0}}</p>' +
                  '<span class="label" ng-class="{\"label-success\": card.status === \"Active\", \"label-danger\": card.status !== \"Active\"}">{{card.status}}</span>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.selectCard = function() {
            scope.onSelect({cardId: scope.card.cardId});
          };
        }
      };
    }]);
})();