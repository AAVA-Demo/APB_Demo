(function() {
  'use strict';
  angular.module('cardManagement')
    .component('cardComparison', {
      bindings: {
        cards: '<'
      },
      template: '<div class="card-comparison" ng-if="$ctrl.cards.length > 0">' +
                '<h3>Card Comparison</h3>' +
                '<table class="table table-bordered">' +
                '<thead>' +
                '<tr>' +
                '<th>Card</th>' +
                '<th ng-repeat="card in $ctrl.cards">{{card.cardType}} {{card.cardNumber}}</th>' +
                '</tr>' +
                '</thead>' +
                '<tbody>' +
                '<tr>' +
                '<td><strong>Credit Limit</strong></td>' +
                '<td ng-repeat="card in $ctrl.cards">{{card.creditLimit | customCurrency}}</td>' +
                '</tr>' +
                '<tr>' +
                '<td><strong>Current Balance</strong></td>' +
                '<td ng-repeat="card in $ctrl.cards">{{card.currentBalance | customCurrency}}</td>' +
                '</tr>' +
                '<tr>' +
                '<td><strong>Available Credit</strong></td>' +
                '<td ng-repeat="card in $ctrl.cards">{{card.availableCredit | customCurrency}}</td>' +
                '</tr>' +
                '<tr>' +
                '<td><strong>Status</strong></td>' +
                '<td ng-repeat="card in $ctrl.cards">{{card.status}}</td>' +
                '</tr>' +
                '</tbody>' +
                '</table>' +
                '</div>'
    });
})();