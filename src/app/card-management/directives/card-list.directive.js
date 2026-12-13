(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardList', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '='
        },
        template: '<div class="row">' +
                  '  <div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards">' +
                  '    <div class="card-item panel panel-default">' +
                  '      <div class="panel-body">' +
                  '        <h4>{{card.cardType}} - {{card.cardNumber}}</h4>' +
                  '        <p><strong>Holder:</strong> {{card.cardHolderName}}</p>' +
                  '        <p><strong>Limit:</strong> {{card.creditLimit | currency:"₹":0}}</p>' +
                  '        <p><strong>Available:</strong> {{card.availableCredit | currency:"₹":0}}</p>' +
                  '        <p><strong>Outstanding:</strong> {{card.outstandingAmount | currency:"₹":0}}</p>' +
                  '        <p><span class="label" ng-class="{\"label-success\": card.status === \"Active\", \"label-danger\": card.status !== \"Active\"}">{{card.status | cardStatusFilter}}</span></p>' +
                  '        <a href="#!/cards/{{card.cardId}}" class="btn btn-primary btn-sm">View Details</a>' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();