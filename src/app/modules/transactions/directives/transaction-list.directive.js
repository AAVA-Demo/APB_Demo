(function(){
'use strict';
angular.module('transactionModule').directive('transactionList',[function(){
return{
restrict:'E',
scope:{transactions:'='},
template:'<div class="table-responsive"><table class="table table-striped table-bordered"><thead><tr><th>Date</th><th>Merchant</th><th>Amount</th><th>Category</th><th>Card</th><th>Status</th></tr></thead><tbody><tr ng-repeat="txn in transactions"><td>{{txn.transactionDate | date:"dd/MM/yyyy"}}</td><td>{{txn.merchantName}}</td><td>₹{{txn.amount | number:2}}</td><td>{{txn.category}}</td><td>Card {{txn.cardId}}</td><td><span class="label label-success" ng-if="txn.status===\'Posted\'">{{txn.status}}</span><span class="label label-warning" ng-if="txn.status===\'Pending\'">{{txn.status}}</span></td></tr></tbody></table></div>'
};
}]);
})();