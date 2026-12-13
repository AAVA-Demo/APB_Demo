(function(){
'use strict';
angular.module('creditCard.analytics').directive('categoryFilter',[function(){
return{
restrict:'E',
scope:{categories:'=',onFilter:'&',selectedCategory:'='},
template:'<div class="category-filter"><button ng-repeat="cat in categories" class="btn filter-btn" ng-class="{\"btn-primary\":selectedCategory===cat.category,\"btn-default\":selectedCategory!==cat.category}" ng-click="selectCategory(cat.category)">{{cat.category}} ({{cat.transactionCount}})</button><button class="btn btn-warning filter-btn" ng-click="clearFilter()" ng-show="selectedCategory">Clear Filter</button></div>',
link:function(scope){
scope.selectCategory=function(category){
scope.onFilter({category:category});
};
scope.clearFilter=function(){
scope.onFilter({category:null});
};
}
};
}]);
})();