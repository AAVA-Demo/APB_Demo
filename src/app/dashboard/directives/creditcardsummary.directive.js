(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('creditCardSummary', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: '<div class="card-summary">' +
                  '  <div class="row">' +
                  '    <div class="col-xs-8">' +
                  '      <h4 style="margin-top:0;">{{card.bankName}}</h4>' +
                  '      <p class="text-muted">{{card.cardNumber}}</p>' +
                  '    </div>' +
                  '    <div class="col-xs-4 text-right">' +
                  '      <span class="label label-primary">{{card.cardType}}</span>' +
                  '    </div>' +
                  '  </div>' +
                  '  <div class="row" style="margin-top:10px;">' +
                  '    <div class="col-xs-6">' +
                  '      <small class="text-muted">Credit Limit</small><br>' +
                  '      <strong>{{card.creditLimit | currency}}</strong>' +
                  '    </div>' +
                  '    <div class="col-xs-6">' +
                  '      <small class="text-muted">Available</small><br>' +
                  '      <strong class="text-success">{{card.availableCredit | currency}}</strong>' +
                  '    </div>' +
                  '  </div>' +
                  '  <div class="row" style="margin-top:10px;">' +
                  '    <div class="col-xs-6">' +
                  '      <small class="text-muted">Outstanding</small><br>' +
                  '      <strong class="text-danger">{{card.outstandingBalance | currency}}</strong>' +
                  '    </div>' +
                  '    <div class="col-xs-6">' +
                  '      <small class="text-muted">Due Date</small><br>' +
                  '      <strong>{{card.dueDate | date:"MMM dd, yyyy"}}</strong>' +
                  '    </div>' +
                  '  </div>' +
                  '  <div class="progress" style="margin-top:15px; margin-bottom:0;">' +
                  '    <div class="progress-bar" role="progressbar" ' +
                  '         ng-style="{width: ((card.outstandingBalance / card.creditLimit) * 100) + \'%\'}" ' +
                  '         ng-class="{\"progress-bar-success\": (card.outstandingBalance / card.creditLimit) < 0.3, ' +
                  '                     \"progress-bar-warning\": (card.outstandingBalance / card.creditLimit) >= 0.3 && (card.outstandingBalance / card.creditLimit) < 0.7, ' +
                  '                     \"progress-bar-danger\": (card.outstandingBalance / card.creditLimit) >= 0.7}">' +
                  '      {{((card.outstandingBalance / card.creditLimit) * 100).toFixed(1)}}% utilized' +
                  '    </div>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();