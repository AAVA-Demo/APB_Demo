(function() {
'use strict';
angular.module('app.transactions').directive('transactionList', function() {
return {
restrict: 'E',
scope: {transactions: '=', onSelect: '&'},
template: '<table class="table table-striped table-hover"><thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Amount</th><th>Card</th><th>Status</th></tr></thead><tbody><tr ng-repeat="txn in transactions" class="transaction-row" ng-click="onSelect({txn: txn})"><td>{{txn.transactionDate | date:"short"}}</td><td>{{txn.merchantName}}</td><td>{{txn.category}}</td><td>{{txn.amount | currency}}</td><td>{{txn.cardName}}</td><td>{{txn.status}}</td></tr></tbody></table>'
};
});
})();