(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardComparison', [function() {
      return {
        restrict: 'E',
        scope: {
          selectedCards: '=',
          allCards: '=',
          summaries: '='
        },
        template: '<div class="panel panel-warning">' +
                  '  <div class="panel-heading"><h4>Card Comparison</h4></div>' +
                  '  <div class="panel-body">' +
                  '    <table class="table table-bordered">' +
                  '      <thead>' +
                  '        <tr>' +
                  '          <th>Metric</th>' +
                  '          <th ng-repeat="cardId in selectedCards">{{getCardName(cardId)}}</th>' +
                  '        </tr>' +
                  '      </thead>' +
                  '      <tbody>' +
                  '        <tr>' +
                  '          <td><strong>Credit Limit</strong></td>' +
                  '          <td ng-repeat="cardId in selectedCards">${{getCard(cardId).creditLimit | number:2}}</td>' +
                  '        </tr>' +
                  '        <tr>' +
                  '          <td><strong>Available Credit</strong></td>' +
                  '          <td ng-repeat="cardId in selectedCards">${{getCard(cardId).availableCredit | number:2}}</td>' +
                  '        </tr>' +
                  '        <tr>' +
                  '          <td><strong>Outstanding</strong></td>' +
                  '          <td ng-repeat="cardId in selectedCards">${{getCard(cardId).outstandingAmount | number:2}}</td>' +
                  '        </tr>' +
                  '        <tr>' +
                  '          <td><strong>Monthly Spend</strong></td>' +
                  '          <td ng-repeat="cardId in selectedCards">${{getSummary(cardId).monthlySpend | number:2}}</td>' +
                  '        </tr>' +
                  '      </tbody>' +
                  '    </table>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.getCard = function(cardId) {
            return scope.allCards.find(function(c) { return c.cardId === cardId; }) || {};
          };
          scope.getSummary = function(cardId) {
            return scope.summaries.find(function(s) { return s.cardId === cardId; }) || {};
          };
          scope.getCardName = function(cardId) {
            var card = scope.getCard(cardId);
            return card.bankName + ' ' + card.cardNumber;
          };
        }
      };
    }]);