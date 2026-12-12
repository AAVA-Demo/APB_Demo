(function() {
  'use strict';
  angular.module('dashboard')
    .directive('multiCardSummary', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '='
        },
        template: '<div class="panel panel-default">' +
                  '  <div class="panel-heading"><h4>All Credit Cards</h4></div>' +
                  '  <div class="panel-body">' +
                  '    <div class="row">' +
                  '      <div class="col-md-4" ng-repeat="card in cards">' +
                  '        <div class="card-summary-item">' +
                  '          <h5>{{card.bankName}} {{card.cardType}}</h5>' +
                  '          <p><strong>Card:</strong> {{card.cardNumber}}</p>' +
                  '          <p><strong>Limit:</strong> ${{card.creditLimit | number:2}}</p>' +
                  '          <p><strong>Available:</strong> ${{card.availableCredit | number:2}}</p>' +
                  '          <p><strong>Outstanding:</strong> ${{card.outstandingAmount | number:2}}</p>' +
                  '        </div>' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>'
      };
    }]);