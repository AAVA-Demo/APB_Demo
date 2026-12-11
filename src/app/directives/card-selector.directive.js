(function(){
'use strict';
angular.module('creditCardApp').directive('cardSelector',function(){
return{
restrict:'E',
scope:{cards:'=',onFilter:'&'},
template:'<div class="card-selector"><label>Filter by Card Type:</label><input type="text" class="form-control" ng-model="filterText" ng-change="onFilter()" placeholder="Enter card type (e.g., Visa, MasterCard)"></div>',
link:function(scope,element,attrs){
scope.filterText='';
}
};
});
})();