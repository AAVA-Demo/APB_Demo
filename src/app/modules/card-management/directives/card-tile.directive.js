(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&',
          selected: '='
        },
        template: '<div class="card card-tile mb-3" ng-class="{selected: selected}">' +
                  '  <div class="card-body">' +
                  '    <h5 class="card-title">{{ card.cardType }} - {{ card.issuer }}</h5>' +
                  '    <p class="card-text"><strong>{{ card.cardNumber }}</strong></p>' +
                  '    <p class="card-text">Limit: ₹{{ card.creditLimit | number:0 }}</p>' +
                  '    <p class="card-text">Available: ₹{{ card.availableCredit | number:0 }}</p>' +
                  '    <p class="card-text">Monthly Spend: ₹{{ card.monthlySpend | number:0 }}</p>' +
                  '    <button class="btn btn-sm btn-primary" ng-click="onSelect({card: card})">View Details</button>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();