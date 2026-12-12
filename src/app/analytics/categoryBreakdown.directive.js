(function(){'use strict';angular.module('creditCardApp').directive('categoryBreakdown',[function(){return{restrict:'E',scope:{categories:'='},template:'<div class="category-breakdown">'+
'<h5>Category Breakdown</h5>'+
'<div class="kpi-card" ng-repeat="cat in categories track by cat.categoryId" style="margin-bottom:10px;padding:10px">'+
'<div><strong>{{cat.categoryName}}</strong></div>'+
'<div>Amount: <strong>{{cat.totalAmount|currency}}</strong></div>'+
'<div>Transactions: {{cat.transactionCount}}</div>'+
'<div>Percentage: {{cat.percentage|number:1}}%</div>'+
'</div>'+
'<div ng-if="categories.length===0" class="text-center"><p>No category data</p></div>'+
'</div>'};}]);})();