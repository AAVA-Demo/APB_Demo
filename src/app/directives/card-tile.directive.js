(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-tile panel" ng-class="{\"panel-primary\": card.selected, \"panel-default\": !card.selected}" ng-click="selectCard()">' +
                  '  <div class="panel-heading">' +
                  '    <h4>{{ card.cardName }}</h4>' +
                  '  </div>' +
                  '  <div class="panel-body">' +
                  '    <p><strong>{{ card.cardType }}</strong> - {{ card.cardNumber }}</p>' +
                  '    <div class="row">' +
                  '      <div class="col-xs-6"><small>Credit Limit:</small></div>' +
                  '      <div class="col-xs-6 text-right"><strong>{{ card.creditLimit | currency:"₹" }}</strong></div>' +
                  '    </div>' +
                  '    <div class="row">' +
                  '      <div class="col-xs-6"><small>Available:</small></div>' +
                  '      <div class="col-xs-6 text-right">{{ card.availableCredit | currency:"₹" }}</div>' +
                  '    </div>' +
                  '    <div class="row">' +
                  '      <div class="col-xs-6"><small>Outstanding:</small></div>' +
                  '      <div class="col-xs-6 text-right">{{ card.outstandingBalance | currency:"₹" }}</div>' +
                  '    </div>' +
                  '    <div class="progress" style="margin-top:10px;">' +
                  '      <div class="progress-bar" ng-class="{\"progress-bar-danger\": card.utilizationPercentage > 80, \"progress-bar-warning\": card.utilizationPercentage > 50 && card.utilizationPercentage <= 80, \"progress-bar-success\": card.utilizationPercentage <= 50}" role="progressbar" ng-style="{width: card.utilizationPercentage + \"%\"}">' +
                  '        {{ card.utilizationPercentage | number:1 }}%' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope) {
          scope.selectCard = function() {
            scope.onSelect({ card: scope.card });
          };
        }
      };
    }]);
})();