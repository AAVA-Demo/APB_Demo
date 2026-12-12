(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardItem', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onClick: '&'
        },
        template: '<div class="card-item panel panel-info" ng-click="onClick({card: card})">' +
                  '  <div class="panel-heading">' +
                  '    <h4>{{card.cardType}} - {{card.bankName}}</h4>' +
                  '  </div>' +
                  '  <div class="panel-body">' +
                  '    <p><strong>Card Number:</strong> ****{{card.cardNumber.slice(-4)}}</p>' +
                  '    <p><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</p>' +
                  '    <p><strong>Available Credit:</strong> ${{card.availableCredit | number:2}}</p>' +
                  '    <p><strong>Utilization:</strong> {{card.utilizationPercent}}%</p>' +
                  '    <div class="progress">' +
                  '      <div class="progress-bar" role="progressbar" ng-style="{width: card.utilizationPercent + "%"}" aria-valuenow="{{card.utilizationPercent}}" aria-valuemin="0" aria-valuemax="100">{{card.utilizationPercent}}%</div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          element.find('.card-item').css('cursor', 'pointer');
        }
      };
    }]);
})();