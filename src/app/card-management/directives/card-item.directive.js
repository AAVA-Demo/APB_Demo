(function() {
  'use strict';
  angular.module('cardManagementModule')
    .directive('cardItem', cardItem);
  function cardItem() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&',
        spendDetails: '='
      },
      template: '<div class="card-item-directive" ng-click="selectCard()"><div class="card-header"><h4>{{card.cardType}} - {{card.cardNumber}}</h4><span class="badge" ng-class="{\"badge-success\": card.status === \"Active\", \"badge-danger\": card.status !== \"Active\"}">{{card.status}}</span></div><div class="card-body"><p><strong>Issuer:</strong> {{card.issuer}}</p><p><strong>Holder:</strong> {{card.cardHolderName}}</p><p><strong>Expires:</strong> {{card.expiryDate}}</p><hr><p><strong>Credit Limit:</strong> {{card.totalCreditLimit | currency}}</p><p><strong>Available Credit:</strong> {{card.availableCredit | currency}}</p><p><strong>Outstanding:</strong> {{card.outstandingBalance | currency}}</p><p><strong>Monthly Spend:</strong> {{card.currentMonthSpend | currency}}</p><p ng-if="card.analytics"><strong>Limit Utilization:</strong> {{card.analytics.limitUtilization}}%</p><div ng-if="spendDetails"><hr><p><strong>Total Transactions:</strong> {{spendDetails.transactionCount}}</p><p><strong>Total Spend:</strong> {{spendDetails.totalSpend | currency}}</p></div></div></div>',
      link: function(scope, element, attrs) {
        scope.selectCard = function() {
          scope.onSelect({card: scope.card});
        };
      }
    };
  }
})();