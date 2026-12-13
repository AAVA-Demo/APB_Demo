(function(){
'use strict';
angular.module('spendingAnalytics').directive('categoryBreakdown',['$filter',function($filter){
return{
restrict:'E',
scope:{categories:'=',selected:'='},
template:'<div class="category-breakdown">'+
'<h4>Category Details</h4>'+
'<table class="table table-striped">'+
'<thead>'+
'<tr>'+
'<th ng-click="sortBy=\'category\';reverse=!reverse">Category</th>'+
'<th ng-click="sortBy=\'amount\';reverse=!reverse">Amount</th>'+
'<th ng-click="sortBy=\'transactionCount\';reverse=!reverse">Transactions</th>'+
'<th ng-click="sortBy=\'percentage\';reverse=!reverse">Percentage</th>'+
'</tr>'+
'</thead>'+
'<tbody>'+
'<tr ng-repeat="cat in categories | orderBy:sortBy:reverse" ng-class="{\'info\':cat===selected}">'+
'<td>{{cat.category}}</td>'+
'<td>{{cat.amount | currency}}</td>'+
'<td>{{cat.transactionCount}}</td>'+
'<td>{{cat.percentage | number:1}}%</td>'+
'</tr>'+
'</tbody>'+
'</table>'+
'</div>',
link:function(scope){
scope.sortBy='amount';
scope.reverse=true;
}
};
}]);
})();