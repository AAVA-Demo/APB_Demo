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
        template: '<div class="card-tile" ng-click="onSelect({card: card})">' +
                  '<div class="card-header">' +
                  '<span class="card-type">{{card.cardType}}</span>' +
                  '<span class="card-status" ng-class="getStatusClass()">{{card.status}}</span>' +
                  '</div>' +
                  '<div class="card-number">{{card.cardNumber}}</div>' +
                  '<div class="card-details">' +
                  '<div class="detail-row">' +
                  '<span class="detail-label">Credit Limit:</span>' +
                  '<span class="detail-value">{{card.creditLimit | customCurrency}}</span>' +
                  '</div>' +
                  '<div class="detail-row">' +
                  '<span class="detail-label">Current Balance:</span>' +
                  '<span class="detail-value">{{card.currentBalance | customCurrency}}</span>' +
                  '</div>' +
                  '<div class="detail-row">' +
                  '<span class="detail-label">Available Credit:</span>' +
                  '<span class="detail-value">{{card.availableCredit | customCurrency}}</span>' +
                  '</div>' +
                  '</div>' +
                  '</div>',
        link: function(scope) {
          scope.getStatusClass = function() {
            if (scope.card.status === 'Active') return 'status-active';
            if (scope.card.status === 'Blocked') return 'status-blocked';
            if (scope.card.status === 'Expired') return 'status-expired';
            return '';
          };
        }
      };
    });
})();