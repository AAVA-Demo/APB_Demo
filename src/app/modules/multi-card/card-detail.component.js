(function() {
  'use strict';
  angular.module('creditCard.multiCard')
    .component('cardDetail', {
      bindings: {
        card: '<'
      },
      template: '<div class="card-detail">' +
                '  <p><strong>{{$ctrl.card.cardType}}</strong></p>' +
                '  <p>{{$ctrl.card.cardNumber}}</p>' +
                '  <p><strong>Cardholder:</strong> {{$ctrl.card.cardHolderName}}</p>' +
                '  <p><strong>Credit Limit:</strong> ${{$ctrl.card.creditLimit | number:2}}</p>' +
                '  <p><strong>Available:</strong> ${{$ctrl.card.availableCredit | number:2}}</p>' +
                '  <p><strong>Outstanding:</strong> ${{$ctrl.card.outstandingAmount | number:2}}</p>' +
                '  <p><strong>Monthly Spend:</strong> ${{$ctrl.card.monthlySpend | number:2}}</p>' +
                '  <p><strong>Due Date:</strong> {{$ctrl.card.dueDate | date:"MMM dd, yyyy"}}</p>' +
                '  <p><span class="label" ng-class="{\"label-success\": $ctrl.card.status === \"Active\", \"label-danger\": $ctrl.card.status !== \"Active\"}">{{$ctrl.card.status}}</span></p>' +
                '  <div ng-if="$ctrl.card.benefits.length > 0">' +
                '    <p><strong>Benefits:</strong></p>' +
                '    <p><span ng-repeat="benefit in $ctrl.card.benefits" class="label label-info" style="margin-right: 5px;">{{benefit}}</span></p>' +
                '  </div>' +
                '</div>',
      controller: function() {
        var ctrl = this;
      }
    });
})();