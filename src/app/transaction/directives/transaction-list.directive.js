(function(){'use strict';angular.module('transaction.module').directive('transactionList',[function(){return{restrict:'E',scope:{transactions:'=',loading:'='},template:'<div class="table-responsive">'+
'<table class="table table-striped">'+
'<thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Amount</th><th>Card</th><th>Status</th></tr></thead>'+
'<tbody>'+
'<tr ng-if="loading"><td colspan="6" class="text-center">Loading...</td></tr>'+
'<tr ng-if="!loading && transactions.length===0"><td colspan="6" class="text-center">No transactions found</td></tr>'+
'<tr ng-repeat="txn in transactions track by txn.transactionId" class="transaction-row">'+
'<td>{{txn.transactionDate|date:"dd/MM/yyyy"}}</td>'+
'<td>{{txn.merchant}}</td>'+
'<td><span class="category-badge" style="background:#e3f2fd;">{{txn.category}}</span></td>'+
'<td>₹{{txn.amount|number:2}}</td>'+
'<td>****{{txn.cardNumber.slice(-4)}}</td>'+
'<td><span class="label" ng-class="{\"label-success\":txn.status===\"Completed\",\"label-warning\":txn.status===\"Pending\"}">{{txn.status}}</span></td>'+
'</tr>'+
'</tbody>'+
'</table>'+
'</div>'};}]);})();