(function() {
'use strict';
angular.module('transactionManagement')
.directive('transactionList', function() {
return {
restrict: 'E',
scope: {
transactions: '=',
paginationConfig: '=',
onPageChange: '&'
},
template: '<div class="transaction-list">' +
'<table class="table table-striped table-hover">' +
'<thead>' +
'<tr>' +
'<th>Date</th>' +
'<th>Card</th>' +
'<th>Merchant</th>' +
'<th>Category</th>' +
'<th>Amount</th>' +
'<th>Status</th>' +
'</tr>' +
'</thead>' +
'<tbody>' +
'<tr ng-repeat="txn in transactions">' +
'<td>{{txn.transactionDate | date:\'short\'}}</td>' +
'<td>{{txn.cardName}}</td>' +
'<td>{{txn.merchantName}}</td>' +
'<td>{{txn.category}}</td>' +
'<td>{{txn.amount | currency}}</td>' +
'<td><span class="label" ng-class="{\'label-success\': txn.status === \'Posted\', \'label-warning\': txn.status === \'Pending\'}">{{txn.status}}</span></td>' +
'</tr>' +
'<tr ng-if="transactions.length === 0">' +
'<td colspan="6" class="text-center">No transactions found</td>' +
'</tr>' +
'</tbody>' +
'</table>' +
'<div class="text-center" ng-if="paginationConfig.totalRecords > paginationConfig.pageSize">' +
'<ul class="pagination">' +
'<li ng-class="{disabled: paginationConfig.currentPage === 1}">' +
'<a href="" ng-click="prevPage()">&laquo;</a>' +
'</li>' +
'<li ng-repeat="page in getPages()" ng-class="{active: page === paginationConfig.currentPage}">' +
'<a href="" ng-click="goToPage(page)">{{page}}</a>' +
'</li>' +
'<li ng-class="{disabled: paginationConfig.currentPage === getTotalPages()}">' +
'<a href="" ng-click="nextPage()">&raquo;</a>' +
'</li>' +
'</ul>' +
'</div>' +
'</div>',
link: function(scope, element, attrs) {
scope.getTotalPages = function() {
return Math.ceil(scope.paginationConfig.totalRecords / scope.paginationConfig.pageSize);
};
scope.getPages = function() {
var totalPages = scope.getTotalPages();
var pages = [];
for (var i = 1; i <= totalPages; i++) {
pages.push(i);
}
return pages;
};
scope.goToPage = function(page) {
if (page !== scope.paginationConfig.currentPage) {
scope.paginationConfig.currentPage = page;
scope.onPageChange();
}
};
scope.prevPage = function() {
if (scope.paginationConfig.currentPage > 1) {
scope.paginationConfig.currentPage--;
scope.onPageChange();
}
};
scope.nextPage = function() {
if (scope.paginationConfig.currentPage < scope.getTotalPages()) {
scope.paginationConfig.currentPage++;
scope.onPageChange();
}
};
}
};
});
})();