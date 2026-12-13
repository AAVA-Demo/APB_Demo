(function(){
'use strict';
angular.module('analytics').directive('categoryBreakdown',[function(){
return{restrict:'E',scope:{data:'='},template:'<div class="category-breakdown"><div ng-repeat="(category,amount) in data" class="category-item"><div><strong>{{category}}</strong></div><div>₹{{amount|number:0}}</div><div class="category-bar" ng-style="{width:getPercentage(amount)+\'%\'}"></div></div></div>',link:function(scope,element,attrs){
scope.getPercentage=function(amount){
if(!scope.data)return 0;
const total=Object.values(scope.data).reduce((sum,val)=>sum+val,0);
return total>0?(amount/total*100):0;
};
}};
}]);
})();