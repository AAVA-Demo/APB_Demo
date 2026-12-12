(function() {
  'use strict';
  angular.module('creditCard.management')
    .directive('ccCardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: '<div class="card-tile panel" ng-class="{\"panel-success\": card.status === \"Active\", \"panel-danger\": card.status === \"Blocked\", \"panel-warning\": card.status === \"Expired\"}">' +
          '<div class="panel-heading">' +
          '<h4 class="panel-title">{{card.cardType}} {{card.cardNumber}}</h4>' +
          '</div>' +
          '<div class="panel-body">' +
          '<p><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</p>' +
          '<p><strong>Available:</strong> ${{card.availableCredit | number:2}}</p>' +
          '<p><strong>Outstanding:</strong> ${{card.outstandingAmount | number:2}}</p>' +
          '<p><strong>Status:</strong> <span class="label" ng-class="{\"label-success\": card.status === \"Active\", \"label-danger\": card.status === \"Blocked\", \"label-warning\": card.status === \"Expired\"}">{{card.status}}</span></p>' +
          '<p><strong>Expires:</strong> {{card.expiryDate}}</p>' +
          '</div>' +
          '</div>',
        link: function(scope, element, attrs) {
          element.on('click', function() {
            element.find('.card-tile').addClass('card-selected');
          });
        }
      };
    }]);
})();