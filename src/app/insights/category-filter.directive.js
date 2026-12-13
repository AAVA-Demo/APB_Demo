(function(){
'use strict';
angular.module('creditCardApp').directive('categoryFilter',[function(){
return{
restrict:'E',
scope:{categories:'=',onFilter:'&'},
template:'<div class="form-group">'+
'<label>Filter by Category:</label>'+
'<select class="form-control" ng-model="selectedCategory" ng-change="applyFilter()">'+
'<option value="">All Categories</option>'+
'<option ng-repeat="cat in categories track by cat.category" value="{{cat.category}}">{{cat.category}}</option>'+
'</select>'+
'</div>',
link:function(scope){
scope.selectedCategory='';
scope.applyFilter=function(){
scope.onFilter({category:scope.selectedCategory});
};
}
};
}]);
})();