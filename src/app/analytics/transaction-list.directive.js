(function(){
'use strict';
angular.module('app.analytics').directive('transactionList',transactionList);
transactionList.$inject=[];
function transactionList(){
return{
restrict:'E',
scope:{transactions:'='},
template:'<div class="chart-container"><h4>Transactions ({{transactions.length}})</h4><div ng-repeat="t in transactions|limitTo:20 track by t.transactionId" class="transaction-row"><div><strong>{{t.merchant}}</strong> <span class="label label-default">{{t.category}}</span></div><div class="text-muted" style="font-size:12px">{{t.transactionDate|date:"dd MMM yyyy"}} - {{t.description}}</div><div style="font-size:16px;font-weight:600;color:#27ae60;margin-top:5px">₹{{t.amount|number:0}}</div></div><div ng-if="transactions.length===0" class="text-muted">No transactions found</div></div>'
};
}
})();