(function(){
'use strict';
angular.module('analytics').directive('transactionList',[function(){
return{restrict:'E',scope:{transactions:'=',formatCurrency:'&',formatDate:'&'},template:'<div class="transaction-list"><h4>Transactions</h4><div ng-if="transactions.length===0"><p>No transactions found.</p></div><div class="transaction-item" ng-repeat="txn in transactions|limitTo:50 track by txn.transactionId"><div class="row"><div class="col-xs-6"><strong>{{txn.merchantName}}</strong><br><small>{{formatDate({date:txn.transactionDate})}}</small></div><div class="col-xs-3"><span class="category-badge">{{txn.category}}</span></div><div class="col-xs-3 text-right"><strong>{{formatCurrency({amount:txn.amount})}}</strong></div></div></div></div>'};
}]);
})();