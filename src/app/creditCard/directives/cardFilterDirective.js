(function(){
'use strict';
angular.module('creditCardModule').directive('cardFilter',['CardFilterService',function(CardFilterService){
return{
restrict:'E',template:'<div class="card-filter-panel"><div class="row"><div class="col-md-4"><label>Card Type:</label><select class="form-control" ng-model="filterState.cardType" ng-change="onFilterChange()"><option value="">All</option><option value="Visa">Visa</option><option value="MasterCard">MasterCard</option><option value="Amex">Amex</option></select></div><div class="col-md-4"><label>Status:</label><select class="form-control" ng-model="filterState.status" ng-change="onFilterChange()"><option value="">All</option><option value="Active">Active</option><option value="Blocked">Blocked</option><option value="Expired">Expired</option></select></div><div class="col-md-4"><label>Search:</label><input type="text" class="form-control" ng-model="filterState.searchTerm" ng-change="onFilterChange()" placeholder="Card number or name"></div></div></div>',scope:{onFilterApply:'&'},link:function(scope,element,attrs){
scope.filterState=CardFilterService.filterState;
scope.onFilterChange=function(){
scope.onFilterApply();
};
}
};
}]);
})();