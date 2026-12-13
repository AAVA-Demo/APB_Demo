(function(){
'use strict';
angular.module('creditCardApp').directive('cardFilter',[function(){
return{
restrict:'E',
scope:{onFilter:'&'},
template:'<div class="form-group"><input type="text" class="form-control" placeholder="Search cards..." ng-model="searchTerm" ng-change="filter()"></div>',
link:function(scope,element,attrs){
scope.filter=function(){
scope.onFilter({criteria:scope.searchTerm});
};
}
};
}]);
})();