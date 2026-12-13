(function() {
  'use strict';
  angular.module('creditCard.analytics').component('transactionList', {
    bindings: {
      transactions: '<',
      onSort: '&'
    },
    template: '<div class="transaction-table">' +
              '<table class="table table-striped table-hover">' +
              '<thead>' +
              '<tr>' +
              '<th ng-click="$ctrl.onSort({field: \'date\'})">Date <span class="glyphicon glyphicon-sort"></span></th>' +
              '<th ng-click="$ctrl.onSort({field: \'merchant\'})">Merchant <span class="glyphicon glyphicon-sort"></span></th>' +
              '<th ng-click="$ctrl.onSort({field: \'category\'})">Category <span class="glyphicon glyphicon-sort"></span></th>' +
              '<th ng-click="$ctrl.onSort({field: \'amount\'})">Amount <span class="glyphicon glyphicon-sort"></span></th>' +
              '</tr>' +
              '</thead>' +
              '<tbody>' +
              '<tr ng-repeat="txn in $ctrl.transactions | limitTo:50">' +
              '<td>{{txn.date | date:\'dd/MM/yyyy\'}}</td>' +
              '<td>{{txn.merchant}}</td>' +
              '<td><span class="label label-info">{{txn.category}}</span></td>' +
              '<td>₹{{txn.amount | number:0}}</td>' +
              '</tr>' +
              '</tbody>' +
              '</table>' +
              '</div>'
  });
})();