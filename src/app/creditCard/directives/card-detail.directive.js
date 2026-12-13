(function() {
  'use strict';
  angular.module('creditCardModule').directive('cardDetail', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="panel panel-primary"><div class="panel-heading"><h3>{{card.cardType}} - {{card.cardNumber}}</h3></div><div class="panel-body"><div class="row"><div class="col-md-6"><p><strong>Card Holder:</strong> {{card.cardHolderName}}</p><p><strong>Card Type:</strong> {{card.cardType}}</p><p><strong>Issuer:</strong> {{card.issuer}}</p><p><strong>Expiry Date:</strong> {{card.expiryDate}}</p><p><strong>Status:</strong> <span class="label label-success" ng-if="card.isActive">Active</span><span class="label label-danger" ng-if="!card.isActive">Inactive</span></p></div><div class="col-md-6"><p><strong>Credit Limit:</strong> {{card.creditLimit | currency:"₹":0}}</p><p><strong>Available Credit:</strong> {{card.availableCredit | currency:"₹":0}}</p><p><strong>Outstanding Balance:</strong> {{card.outstandingBalance | currency:"₹":0}}</p><p><strong>Utilization:</strong> {{((card.outstandingBalance / card.creditLimit) * 100).toFixed(1)}}%</p></div></div></div></div>'
    };
  }]);
})();