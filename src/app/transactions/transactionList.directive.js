(function(){'use strict';angular.module('creditCardApp').directive('transactionList',[function(){return{restrict:'E',scope:{transactions:'=',onSelect:'&'},template:'<div class="transaction-list">'+
'<div class="transaction-row" ng-repeat="txn in transactions track by txn.transactionId" ng-click="selectTransaction(txn.transactionId)">'+
'<div class="row">'+
'<div class="col-xs-6"><strong>{{txn.merchantName}}</strong><br><small>{{txn.transactionDate|date:"short"}}</small></div>'+
'<div class="col-xs-3"><span class="category-badge" style="background:#9b59b6;color:#fff">{{txn.category}}</span></div>'+
'<div class="col-xs-3 text-right"><strong>{{txn.amount|currency}}</strong><br><small>****{{txn.cardLastFour}}</small></div>'+
'</div>'+
'</div>'+
'<div ng-if="transactions.length===0" class="text-center"><p>No transactions found</p></div>'+
'</div>',link:function(scope){scope.selectTransaction=function(transactionId){scope.onSelect({transactionId:transactionId});};}};} ]);})();