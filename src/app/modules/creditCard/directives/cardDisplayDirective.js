(function() {
  'use strict';
  angular.module('creditCardModule')
    .directive('cardDisplay', ['$filter', function($filter) {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          analysis: '='
        },
        template: '<div class="panel panel-default card-panel">' +
                  '<div class="panel-heading">' +
                  '<h4>{{ card.cardType }} - {{ card.cardNumber }}</h4>' +
                  '</div>' +
                  '<div class="panel-body">' +
                  '<p><strong>Card Holder:</strong> {{ card.cardHolderName }}</p>' +
                  '<p><strong>Credit Limit:</strong> {{ card.creditLimit | currencyFormat }}</p>' +
                  '<p><strong>Available Credit:</strong> {{ card.availableCredit | currencyFormat }}</p>' +
                  '<p><strong>Outstanding:</strong> {{ card.outstandingAmount | currencyFormat }}</p>' +
                  '<p><strong>Expiry:</strong> {{ card.expiryDate }}</p>' +
                  '<p ng-if="analysis"><strong>Monthly Spend:</strong> {{ analysis.monthlySpend | currencyFormat }}</p>' +
                  '<span ng-if="card.isActive" class="label label-success">Active</span>' +
                  '<span ng-if="!card.isActive" class="label label-default">Inactive</span>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$watch('card.outstandingAmount', function(newVal) {
            if (newVal && scope.card.creditLimit && (newVal / scope.card.creditLimit) > 0.8) {
              element.find('.card-panel').addClass('panel-warning');
            }
          });
        }
      };
    }]);
})();