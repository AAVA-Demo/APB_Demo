(function(){
'use strict';
angular.module('creditCardApp').directive('categoryFilter',[categoryFilter]);
function categoryFilter(){
return{
restrict:'E',
scope:{categories:'=',selectedCategory:'=',onSelect:'&'},
template:'<div class="chart-container"><h4>Filter by Category</h4><div class="btn-group" role="group"><button type="button" class="btn btn-default" ng-class="{active:!selectedCategory}" ng-click="selectCategory(null)">All</button><button type="button" class="btn btn-default" ng-repeat="cat in categories" ng-class="{active:selectedCategory===cat}" ng-click="selectCategory(cat)">{{cat}}</button></div></div>',
link:function(scope,element,attrs){
scope.selectCategory=function(category){
scope.selectedCategory=category;
scope.onSelect({category:category});
};
}
};
}
})();