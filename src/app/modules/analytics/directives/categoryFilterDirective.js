(function(){
'use strict';
angular.module('analyticsModule').directive('categoryFilter',[function(){
return{restrict:'E',scope:{filterObj:'=',categories:'=',onApply:'&',onClear:'&'},template:'<div class="category-filter-panel"><div class="filter-group"><label>Categories:</label><div class="checkbox" ng-repeat="cat in categories"><label><input type="checkbox" ng-model="selectedCats[cat.name]"> {{cat.name}}</label></div></div><div class="filter-group"><label>Date Range:</label><input type="date" ng-model="filterObj.dateRange.startDate" class="form-control"><input type="date" ng-model="filterObj.dateRange.endDate" class="form-control"></div><div class="filter-actions"><button class="btn btn-primary" ng-click="apply()">Apply Filter</button><button class="btn btn-default" ng-click="clear()">Clear</button></div></div>',link:function(scope,element,attrs){
scope.selectedCats={};
scope.apply=function(){
scope.filterObj.selectedCategories=[];
for(const key in scope.selectedCats){
if(scope.selectedCats[key]){
scope.filterObj.selectedCategories.push(key);
}
}
scope.onApply();
};
scope.clear=function(){
scope.selectedCats={};
scope.onClear();
};
}};
}]);
})();