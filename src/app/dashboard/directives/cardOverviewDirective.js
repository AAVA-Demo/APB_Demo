(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('cardOverview', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: '<div class="card-overview"><div class="row"><div class="col-xs-12 col-sm-6"><strong>{{card.cardType}}</strong> {{card.cardNumber}}</div><div class="col-xs-12 col-sm-6 text-right"><span class="label label-success">{{card.status}}</span></div></div><div class="row" style="margin-top:10px;"><div class="col-xs-6 col-sm-3"><small>Credit Limit</small><br><strong>{{card.creditLimit | currency:"₹":0}}</strong></div><div class="col-xs-6 col-sm-3"><small>Available</small><br><strong>{{card.availableCredit | currency:"₹":0}}</strong></div><div class="col-xs-6 col-sm-3"><small>Outstanding</small><br><strong>{{card.outstandingBalance | currency:"₹":0}}</strong></div><div class="col-xs-6 col-sm-3"><small>Month Spend</small><br><strong>{{card.currentMonthSpend | currency:"₹":0}}</strong></div></div></div>'
      };
    }]);
})();