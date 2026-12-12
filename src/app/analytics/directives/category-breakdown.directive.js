(function(){
'use strict';
angular.module('analyticsModule').directive('categoryBreakdown',function(){
return{
restrict:'E',scope:{categories:'=',onSelect:'&'},template:'<div class="table-responsive"><table class="table table-striped table-hover"><thead><tr><th>Category</th><th>Amount</th><th>Transactions</th><th>Percentage</th></tr></thead><tbody><tr ng-repeat="cat in categories" ng-click="selectCategory(cat.category)" style="cursor:pointer"><td>{{cat.category}}</td><td>${{cat.totalAmount|number:2}}</td><td>{{cat.transactionCount}}</td><td>{{cat.percentage}}%</td></tr></tbody></table></div>',link:function(scope){
scope.selectCategory=function(category){
if(scope.onSelect){
scope.onSelect({category:category});
}
};
}
};
});
})();