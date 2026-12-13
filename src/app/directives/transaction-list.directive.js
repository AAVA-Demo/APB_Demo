(function(){
'use strict';
angular.module('creditCardApp').directive('transactionList',[function(){
return{restrict:'E',scope:{transactions:'=',tableParams:'=',onDetail:'&'},template:'<table ng-table="tableParams" class="table table-striped table-bordered"><thead><tr><th>Date</th><th>Card</th><th>Merchant</th><th>Category</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead><tbody><tr ng-repeat="txn in transactions"><td>{{txn.transactionDate | date:\'short\'}}</td><td>{{txn.cardName}}</td><td>{{txn.merchantName}}</td><td>{{txn.category}}</td><td>{{txn.amount | currency}}</td><td>{{txn.status}}</td><td><button class="btn btn-sm btn-info" ng-click="onDetail({transaction:txn})">Details</button></td></tr></tbody></table>'};
}]);
})();