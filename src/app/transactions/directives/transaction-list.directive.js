(function(){
'use strict';
angular.module('transactionManagement').directive('transactionList',transactionList);
transactionList.$inject=['TransactionService'];
function transactionList(TransactionService){
return{
restrict:'E',
scope:{transactions:'=',onSelect:'&'},
template:'<div class="transaction-list">'+
'<table class="table table-striped table-hover">'+
'<thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Card</th><th>Amount</th><th>Status</th></tr></thead>'+
'<tbody>'+
'<tr ng-repeat="txn in transactions" ng-click="selectTransaction(txn)" style="cursor:pointer;">'+
'<td>{{txn.transactionDate|date:"MM/dd/yyyy"}}</td>'+
'<td>{{txn.merchantName}}</td>'+
'<td>{{txn.merchantCategory}}</td>'+
'<td>{{txn.cardLabel}}</td>'+
'<td>${{txn.amount|number:2}}</td>'+
'<td><span class="label label-success">{{txn.status}}</span></td>'+
'</tr>'+
'</tbody>'+
'</table>'+
'</div>',
link:function(scope){
scope.selectTransaction=function(txn){
if(scope.onSelect){
scope.onSelect({transaction:txn});
}
};
}
};
}
})();