(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardComparison', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '='
        },
        template: '<div class="panel panel-primary">' +
                  '  <div class="panel-heading"><h4>Card Comparison</h4></div>' +
                  '  <div class="panel-body">' +
                  '    <table class="table table-bordered table-hover">' +
                  '      <thead>' +
                  '        <tr>' +
                  '          <th>Attribute</th>' +
                  '          <th ng-repeat="card in cards">{{card.cardType}}</th>' +
                  '        </tr>' +
                  '      </thead>' +
                  '      <tbody>' +
                  '        <tr>' +
                  '          <td><strong>Card Number</strong></td>' +
                  '          <td ng-repeat="card in cards">{{card.cardNumber}}</td>' +
                  '        </tr>' +
                  '        <tr>' +
                  '          <td><strong>Credit Limit</strong></td>' +
                  '          <td ng-repeat="card in cards">{{card.creditLimit | currency}}</td>' +
                  '        </tr>' +
                  '        <tr>' +
                  '          <td><strong>Available Credit</strong></td>' +
                  '          <td ng-repeat="card in cards">{{card.availableCredit | currency}}</td>' +
                  '        </tr>' +
                  '        <tr>' +
                  '          <td><strong>Outstanding Amount</strong></td>' +
                  '          <td ng-repeat="card in cards">{{card.outstandingAmount | currency}}</td>' +
                  '        </tr>' +
                  '        <tr>' +
                  '          <td><strong>Expiry Date</strong></td>' +
                  '          <td ng-repeat="card in cards">{{card.expiryDate}}</td>' +
                  '        </tr>' +
                  '        <tr>' +
                  '          <td><strong>Status</strong></td>' +
                  '          <td ng-repeat="card in cards"><span class="label" ng-class="{"label-success": card.isActive, "label-danger": !card.isActive}">{{card.isActive ? "Active" : "Inactive"}}</span></td>' +
                  '        </tr>' +
                  '      </tbody>' +
                  '    </table>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {}
      };
    }]);
})();