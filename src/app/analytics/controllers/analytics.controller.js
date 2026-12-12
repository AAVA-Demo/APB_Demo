(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['AnalyticsService','AuthService','$scope','$filter',function(AnalyticsService,AuthService,$scope,$filter){
var vm=this;
vm.analyticsData=null;
vm.isLoading=false;
vm.error=null;
vm.selectedCategory=null;
vm.categoryTransactions=[];
vm.dateRange='all';
vm.loadAnalytics=function(){
vm.isLoading=true;
vm.error=null;
var userId=AuthService.getUserId();
AnalyticsService.loadAnalyticsData(userId,vm.dateRange).then(function(data){
vm.analyticsData=data;
vm.isLoading=false;
vm.initCharts();
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.isLoading=false;
});
};
vm.initCharts=function(){
$scope.$broadcast('analyticsDataLoaded',vm.analyticsData);
};
vm.selectCategory=function(category){
vm.selectedCategory=category;
var userId=AuthService.getUserId();
AnalyticsService.fetchCategoryTransactions(userId,category).then(function(transactions){
vm.categoryTransactions=transactions;
});
};
vm.loadAnalytics();
}]);
})();