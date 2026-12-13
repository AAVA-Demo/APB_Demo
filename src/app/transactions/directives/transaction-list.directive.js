(function(){
'use strict';
angular.module('creditCardApp.transactions').directive('transactionList',[function(){
return{
restrict:'E',scope:{transactions:'=',pagination:'=',onPageChange:'&'},template:'<div class="transaction-table"><h4>Transactions ({{pagination.totalRecords}} records)</h4><div class="table-responsive"><table class="table table-striped table-hover"><thead><tr><th>Date</th><th>Card</th><th>Merchant</th><th>Category</th><th>Amount</th><th>Status</th></tr></thead><tbody><tr ng-repeat="txn in transactions"><td>{{txn.transactionDate|date:"dd-MMM-yyyy"}}</td><td>{{txn.cardName}}</td><td>{{txn.merchantName}}</td><td>{{txn.category}}</td><td>₹{{txn.amount|number}}</td><td><span class="label label-success">{{txn.status}}</span></td></tr><tr ng-if="transactions.length===0"><td colspan="6" class="text-center">No transactions found</td></tr></tbody></table></div><div class="text-center" ng-if="pagination.totalPages>1"><ul class="pagination"><li ng-class="{disabled:pagination.currentPage===1}"><a ng-click="pagination.currentPage>1&&onPageChange({page:pagination.currentPage-1})">Previous</a></li><li ng-repeat="page in getPages()" ng-class="{active:page===pagination.currentPage}"><a ng-click="onPageChange({page:page})">{{page}}</a></li><li ng-class="{disabled:pagination.currentPage===pagination.totalPages}"><a ng-click="pagination.currentPage<pagination.totalPages&&onPageChange({page:pagination.currentPage+1})">Next</a></li></ul></div></div>',link:function(scope){
scope.getPages=function(){
var pages=[];
for(var i=1;i<=scope.pagination.totalPages;i++){
pages.push(i);
}
return pages;
};
}
};
}]);
})();