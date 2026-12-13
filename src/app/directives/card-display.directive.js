(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardDisplay', function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        selected: '=',
        onSelect: '&'
      },
      template: '<div class="card-item" ng-class="{selected: selected}" ng-click="onSelect({card: card})">' +
                '<h4>{{card.cardType}} - {{card.cardNumber | limitTo: 4}}</h4>' +
                '<p><strong>Holder:</strong> {{card.cardHolderName}}</p>' +
                '<p><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</p>' +
                '<p><strong>Available:</strong> ${{card.availableCredit | number:2}}</p>' +
                '<p><strong>Outstanding:</strong> ${{card.outstandingAmount | number:2}}</p>' +
                '<p><strong>Status:</strong> <span ng-class="{' +
                '\'status-active\': card.status === \'Active\',' +
                '\'status-blocked\': card.status === \'Blocked\',' +
                '\'status-expired\': card.status === \'Expired\'}">{{card.status}}</span></p>' +
                '</div>'
    };
  });
})();