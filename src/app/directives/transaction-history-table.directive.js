(function(){
'use strict';
angular.module('creditCardApp').directive('transactionHistoryTable',function(){
return{
restrict:'E',
scope:{transactions:'=',onFilter:'&'},
template:'<div class="transaction-table-wrapper"><h4>Transaction History</h4><div><label>Filter by Category:</label><input type="text" class="form-control" ng-model="categoryFilter" ng-change="onFilter()" placeholder="Enter category" style="max-width:300px;margin-bottom:15px;"></div><table class="transaction-table table table-striped"><thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Amount</th><th>Description</th></tr></thead><tbody><tr ng-repeat="txn in transactions | orderBy:\'-transactionDate\' | limitTo:50"><td>{{txn.transactionDate | date:\'short\'}}</td><td>{{txn.merchantName}}</td><td>{{txn.category}}</td><td>₹{{txn.amount | number:2}}</td><td>{{txn.description}}</td></tr></tbody></table><div ng-if="transactions.length===0" class="alert alert-warning">No transactions found.</div></div>'
};
});
})();