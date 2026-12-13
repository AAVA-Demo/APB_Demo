(function(){
'use strict';
angular.module('analyticsModule')
.directive('transactionList',['AnalyticsService','$filter',function(AnalyticsService,$filter){
return{
restrict:'E',
scope:{transactions:'=',category:'='},
template:'<div>'+
'<h4 ng-if="category">Transactions for {{category}}</h4>'+
'<table class="table table-striped">'+
'<thead><tr><th>Date</th><th>Merchant</th><th>Amount</th><th>Category</th></tr></thead>'+
'<tbody>'+
'<tr ng-repeat="txn in transactions|limitTo:50">'+
'<td>{{txn.transactionDate|date:"short"}}</td>'+
'<td>{{txn.merchant}}</td>'+
'<td>{{txn.amount|currency:"₹":0}}</td>'+
'<td>{{txn.category}}</td>'+
'</tr>'+
'</tbody>'+
'</table>'+
'<p ng-if="transactions.length===0">No transactions found.</p>'+
'</div>'
};
}]);
})();