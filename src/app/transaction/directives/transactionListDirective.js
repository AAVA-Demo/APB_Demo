(function(){'use strict';angular.module('transactionModule').directive('transactionList',[function(){return{restrict:'E',scope:{transactions:'='},template:'<div class="transaction-list">'+
'<div class="transaction-item" ng-repeat="txn in transactions">'+
'<div class="row">'+
'<div class="col-xs-8">'+
'<div class="merchant">{{txn.merchantName}}</div>'+
'<div class="date">{{txn.transactionDate | date:"MMM dd, yyyy"}}</div>'+
'<div><span class="label label-info">{{txn.category}}</span></div>'+
'</div>'+
'<div class="col-xs-4 text-right">'+
'<div class="amount">{{txn.amount | currency}}</div>'+
'<div><span class="label" ng-class="{\"label-success\":txn.status===\"posted\",\"label-warning\":txn.status===\"pending\"}">{{txn.status}}</span></div>'+
'</div>'+
'</div>'+
'</div>'+
'<div ng-if="transactions.length===0" class="text-center" style="padding:20px;color:#999;">No transactions found</div>'+
'</div>'};}]);})();