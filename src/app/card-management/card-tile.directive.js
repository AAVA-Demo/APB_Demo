(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardTile', function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-tile" ng-click="onSelect({cardId: card.cardId})">' +
                  '  <div class="card-number">{{ card.cardNumber }}</div>' +
                  '  <div class="card-info">' +
                  '    <div><strong>{{ card.cardType }}</strong></div>' +
                  '    <div>Credit Limit: ₹{{ card.creditLimit | number:2 }}</div>' +
                  '    <div>Available: ₹{{ card.availableCredit | number:2 }}</div>' +
                  '    <div>Outstanding: ₹{{ card.outstandingAmount | number:2 }}</div>' +
                  '    <div>This Month: ₹{{ card.currentMonthSpend | number:2 }}</div>' +
                  '    <div><span class="label" ng-class="{' +
                  '      \'label-success\': card.status === \'Active\',' +
                  '      \'label-danger\': card.status === \'Blocked\',' +
                  '      \'label-warning\': card.status === \'Expired\'' +
                  '    }">{{ card.status }}</span></div>' +
                  '  </div>' +
                  '</div>'
      };
    });
})();