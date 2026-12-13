(function(){
'use strict';
angular.module('cardTrackingModule').directive('cardDetails',[function(){
return{restrict:'E',scope:{analysis:'='},template:'<div class="card-details" ng-if="analysis"><h4>Card-Wise Spend Analysis</h4><p><strong>Monthly Spend:</strong> {{analysis.monthlySpend|currency:"₹":0}}</p><p><strong>Transaction Count:</strong> {{analysis.transactionCount}}</p><h5>Category Breakdown</h5><table class="table table-striped"><thead><tr><th>Category</th><th>Amount</th></tr></thead><tbody><tr ng-repeat="cat in analysis.categoryBreakdown"><td>{{cat.category}}</td><td>{{cat.amount|currency:"₹":0}}</td></tr></tbody></table></div>'};
}]);
})();