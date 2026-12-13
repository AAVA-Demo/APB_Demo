(function() {
  'use strict';
  angular.module('creditCard.management')
    .directive('cardCompare', ['$filter', cardCompare]);

  function cardCompare($filter) {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        onClose: '&'
      },
      template: '<div class="card-compare-modal" ng-if="cards.length >= 2">' +
                '  <div class="modal-content">' +
                '    <div class="modal-header">' +
                '      <button type="button" class="close" ng-click="close()">&times;</button>' +
                '      <h3>Card Comparison</h3>' +
                '    </div>' +
                '    <div class="modal-body">' +
                '      <table class="table table-bordered">' +
                '        <thead>' +
                '          <tr>' +
                '            <th>Attribute</th>' +
                '            <th ng-repeat="card in cards track by card.cardId">{{card.cardType}} {{card.cardNumber}}</th>' +
                '          </tr>' +
                '        </thead>' +
                '        <tbody>' +
                '          <tr>' +
                '            <td>Credit Limit</td>' +
                '            <td ng-repeat="card in cards track by card.cardId">{{card.creditLimit | currency}}</td>' +
                '          </tr>' +
                '          <tr>' +
                '            <td>Available Credit</td>' +
                '            <td ng-repeat="card in cards track by card.cardId">{{card.availableCredit | currency}}</td>' +
                '          </tr>' +
                '          <tr>' +
                '            <td>Outstanding Amount</td>' +
                '            <td ng-repeat="card in cards track by card.cardId">{{card.outstandingAmount | currency}}</td>' +
                '          </tr>' +
                '          <tr>' +
                '            <td>Monthly Spend</td>' +
                '            <td ng-repeat="card in cards track by card.cardId">{{card.monthlySpend | currency}}</td>' +
                '          </tr>' +
                '          <tr>' +
                '            <td>Utilization Rate</td>' +
                '            <td ng-repeat="card in cards track by card.cardId">{{card.metrics.utilizationRate}}%</td>' +
                '          </tr>' +
                '          <tr>' +
                '            <td>Status</td>' +
                '            <td ng-repeat="card in cards track by card.cardId">{{card.status}}</td>' +
                '          </tr>' +
                '        </tbody>' +
                '      </table>' +
                '    </div>' +
                '  </div>' +
                '</div>',
      link: function(scope) {
        scope.close = function() {
          scope.onClose();
        };
      }
    };
  }
})();