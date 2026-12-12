(function() {
  'use strict';
  angular.module('creditCard.management')
    .directive('cardTile', function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="panel panel-default card-tile" ng-click="onSelect({cardId: card.cardId})" style="cursor: pointer;">' +
                  '  <div class="panel-heading">' +
                  '    <h4 class="panel-title">{{card.bankName}} - {{card.cardType}}</h4>' +
                  '  </div>' +
                  '  <div class="panel-body">' +
                  '    <p><strong>Card Number:</strong> {{card.cardNumber}}</p>' +
                  '    <p><strong>Credit Limit:</strong> {{card.totalCreditLimit | currency}}</p>' +
                  '    <p><strong>Available:</strong> {{card.availableCredit | currency}}</p>' +
                  '    <p><strong>Outstanding:</strong> {{card.outstandingAmount | currency}}</p>' +
                  '    <div class="progress">' +
                  '      <div class="progress-bar" role="progressbar" ' +
                  '           ng-class="{' +
                  '             \'progress-bar-success\': card.utilizationPercentage < 30,' +
                  '             \'progress-bar-warning\': card.utilizationPercentage >= 30 && card.utilizationPercentage < 70,' +
                  '             \'progress-bar-danger\': card.utilizationPercentage >= 70' +
                  '           }" ' +
                  '           ng-style="{width: card.utilizationPercentage + \'%\'}">' +
                  '        {{card.utilizationPercentage}}%' +
                  '      </div>' +
                  '    </div>' +
                  '    <p class="text-muted"><small>Utilization</small></p>' +
                  '  </div>' +
                  '</div>'
      };
    });
})();