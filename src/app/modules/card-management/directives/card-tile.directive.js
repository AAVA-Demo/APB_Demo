(function() {
  'use strict';
  angular.module('cardManagement.module')
    .directive('cardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-tile" ng-click="onSelect({cardId: card.cardId})">' +
                  '<div class="row">' +
                  '<div class="col-xs-8">' +
                  '<div class="card-number">{{card.cardNumber | cardMask}}</div>' +
                  '<div>{{card.cardHolderName}}</div>' +
                  '</div>' +
                  '<div class="col-xs-4 text-right">' +
                  '<span class="card-type">{{card.cardType}}</span>' +
                  '</div>' +
                  '</div>' +
                  '<hr>' +
                  '<div class="row">' +
                  '<div class="col-xs-6">' +
                  '<small class="text-muted">Credit Limit</small><br>' +
                  '<strong>{{card.creditLimit | currency:"$":0}}</strong>' +
                  '</div>' +
                  '<div class="col-xs-6">' +
                  '<small class="text-muted">Available</small><br>' +
                  '<strong>{{card.availableCredit | currency:"$":0}}</strong>' +
                  '</div>' +
                  '</div>' +
                  '<div class="row" style="margin-top:10px;">' +
                  '<div class="col-xs-6">' +
                  '<small class="text-muted">Monthly Spend</small><br>' +
                  '<strong>{{card.monthlySpend | currency:"$":0}}</strong>' +
                  '</div>' +
                  '<div class="col-xs-6">' +
                  '<small class="text-muted">Status</small><br>' +
                  '<span class="label" ng-class="{\"label-success\": card.status === \"active\", \"label-danger\": card.status !== \"active\"}">{{card.status}}</span>' +
                  '</div>' +
                  '</div>' +
                  '</div>'
      };
    }]);
})();