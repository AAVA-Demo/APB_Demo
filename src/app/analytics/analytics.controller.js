(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController',['SpendingAggregationService','AuthFactory','$scope',function(SpendingAggregationService,AuthFactory,$scope){
var vm=this;
vm.categorySpend=[];
vm.monthlyTrends=[];
vm.categoryLabels=[];
vm.categoryData=[];
vm.trendLabels=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
var userId=AuthFactory.getUserId();
SpendingAggregationService.getCategorySpend(userId).then(function(data){
vm.categorySpend=data;
vm.categoryLabels=data.map(function(c){return c.category;});
vm.categoryData=data.map(function(c){return c.totalSpend;});
},function(err){
vm.error='Failed to load category spending';
});
SpendingAggregationService.getMonthlyTrends(userId).then(function(data){
vm.monthlyTrends=data;
vm.trendLabels=data.map(function(m){return m.month;});
vm.trendData=data.map(function(m){return m.totalSpend;});
vm.loading=false;
},function(err){
vm.error='Failed to load monthly trends';
vm.loading=false;
});
}]);
})();