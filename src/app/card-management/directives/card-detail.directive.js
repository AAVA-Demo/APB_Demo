(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .directive('cardDetail', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          details: '='
        },
        template: '<div class="panel panel-default" ng-if="card">' +
                  '  <div class="panel-heading">' +
                  '    <h3 class="panel-title">{{ card.cardType }} {{ card.cardNumber }}</h3>' +
                  '  </div>' +
                  '  <div class="panel-body">' +
                  '    <div class="row">' +
                  '      <div class="col-sm-6">' +
                  '        <p><strong>Credit Limit:</strong> {{ card.creditLimit | currency }}</p>' +
                  '        <p><strong>Available Credit:</strong> {{ card.availableCredit | currency }}</p>' +
                  '        <p><strong>Outstanding Balance:</strong> {{ card.outstandingBalance | currency }}</p>' +
                  '      </div>' +
                  '      <div class="col-sm-6">' +
                  '        <p><strong>Expiry Date:</strong> {{ card.expiryDate }}</p>' +
                  '        <p><strong>Status:</strong> <span class="label" ng-class="card.isActive ? \'label-success\' : \'label-danger\'">{{ card.isActive ? "Active" : "Inactive" }}</span></p>' +
                  '      </div>' +
                  '    </div>' +
                  '    <hr>' +
                  '    <div ng-if="details">' +
                  '      <h4>Recent Transactions</h4>' +
                  '      <table class="table table-striped">' +
                  '        <thead>' +
                  '          <tr>' +
                  '            <th>Date</th>' +
                  '            <th>Description</th>' +
                  '            <th>Amount</th>' +
                  '          </tr>' +
                  '        </thead>' +
                  '        <tbody>' +
                  '          <tr ng-repeat="txn in details.recentTransactions">' +
                  '            <td>{{ txn.date | date:\'short\' }}</td>' +
                  '            <td>{{ txn.description }}</td>' +
                  '            <td>{{ txn.amount | currency }}</td>' +
                  '          </tr>' +
                  '        </tbody>' +
                  '      </table>' +
                  '      <p><strong>Monthly Spend:</strong> {{ details.monthlySpend | currency }}</p>' +
                  '      <p><strong>Last Payment:</strong> {{ details.lastPaymentAmount | currency }} on {{ details.lastPaymentDate | date:\'mediumDate\' }}</p>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {}
      };
    }]);
})();