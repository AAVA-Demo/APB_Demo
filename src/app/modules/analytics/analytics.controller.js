(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController',['$scope','AnalyticsEngineService','CategoryService','AuthService','$filter',function($scope,AnalyticsEngineService,CategoryService,AuthService,$filter){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.categories=CategoryService.getCategories();
vm.init=function(){
var userId=AuthService.getUserId();
AnalyticsEngineService.getSpendingAnalytics(userId,12).then(function(analytics){
vm.analyticsData=analytics;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load analytics';
vm.loading=false;
$scope.$apply();
});
};
vm.filterByCategory=function(category){
vm.selectedCategory=category;
};
vm.getFilteredCategoryData=function(){
if(!vm.analyticsData||!vm.analyticsData.categorySpending){
return[];
}
var data=vm.analyticsData.categorySpending;
if(vm.selectedCategory){
var filtered={};
filtered[vm.selectedCategory]=data[vm.selectedCategory];
return filtered;
}
return data;
};
vm.init();
}]);
})();