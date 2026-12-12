(function(){
'use strict';
angular.module('transactionsModule')
.directive('transactionList',['transactionViewService',function(transactionViewService){
return{
restrict:'E',
scope:{transactions:'='},
template:'<div class="table-responsive"><table class="table table-striped table-hover"><thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Card</th><th>Amount</th><th>Status</th></tr></thead><tbody><tr ng-repeat="txn in transactions" ng-click="viewDetail(txn.transactionId)" style="cursor:pointer;"><td>{{txn.transactionDate | date:"short"}}</td><td>{{txn.merchantName}}</td><td>{{txn.category}}</td><td>****{{txn.cardLastFour}}</td><td>{{txn.currency}} {{txn.amount | number:2}}</td><td><span class="label label-success" ng-if="txn.status===\'posted\'">Posted</span><span class="label label-warning" ng-if="txn.status===\'pending\'">Pending</span></td></tr></tbody></table></div>',
link:function(scope){
scope.viewDetail=function(id){
window.location.href='#!/transactions/'+id;
};
}
};
}]);
})();