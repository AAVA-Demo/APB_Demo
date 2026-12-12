(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardCard', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-item" ng-click="selectCard()">' +
                  '<div class="row">' +
                  '<div class="col-xs-8">' +
                  '<h4 style="margin-top:0;">{{ card.cardType }} {{ card.cardNumber }}</h4>' +
                  '<p><strong>{{ card.cardHolderName }}</strong></p>' +
                  '<p class="text-muted">Expires: {{ card.expiryDate }}</p>' +
                  '</div>' +
                  '<div class="col-xs-4 text-right">' +
                  '<span class="card-status" ng-class="getStatusClass(card.status)">{{ card.status }}</span>' +
                  '</div>' +
                  '</div>' +
                  '<hr style="margin:10px 0;">' +
                  '<div class="row">' +
                  '<div class="col-xs-6">' +
                  '<small class="text-muted">Credit Limit</small><br>' +
                  '<strong>{{ formatCurrency(card.creditLimit) }}</strong>' +
                  '</div>' +
                  '<div class="col-xs-6">' +
                  '<small class="text-muted">Available</small><br>' +
                  '<strong>{{ formatCurrency(card.availableCredit) }}</strong>' +
                  '</div>' +
                  '</div>' +
                  '<div class="row" style="margin-top:10px;">' +
                  '<div class="col-xs-6">' +
                  '<small class="text-muted">Balance</small><br>' +
                  '<strong>{{ formatCurrency(card.currentBalance) }}</strong>' +
                  '</div>' +
                  '<div class="col-xs-6">' +
                  '<small class="text-muted">Monthly Spend</small><br>' +
                  '<strong>{{ formatCurrency(card.monthlySpend) }}</strong>' +
                  '</div>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.selectCard = function() {
            if (scope.onSelect) {
              scope.onSelect({ card: scope.card });
            }
          };
          scope.getStatusClass = function(status) {
            var statusMap = {
              'Active': 'status-active',
              'Blocked': 'status-blocked',
              'Expired': 'status-expired'
            };
            return statusMap[status] || '';
          };
          scope.formatCurrency = function(amount) {
            return '$' + (amount || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
          };
        }
      };
    }]);
})();