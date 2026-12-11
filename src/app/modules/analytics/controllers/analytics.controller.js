(function(){
'use strict';
angular.module('analytics').controller('AnalyticsController',['$scope','AnalyticsService',function($scope,AnalyticsService){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.userId='user123';
vm.selectedMonth=vm._getCurrentMonth();
vm.selectedCategory=null;
vm.filteredTransactions=[];
vm.init=function(){
vm.loadAnalytics();
};
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
AnalyticsService.getSpendingAnalytics(vm.userId,vm.selectedMonth).then(function(data){
vm.analyticsData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
};
vm.filterByCategory=function(category){
vm.selectedCategory=category;
if(vm.analyticsData&&vm.analyticsData.categoryBreakdown){
var catData=vm.analyticsData.categoryBreakdown.find(function(c){
return c.category===category;
});
if(catData){
vm.filteredTransactions=[{category:category,amount:catData.amount,count:catData.transactionCount}];
}
}
};
vm.clearFilter=function(){
vm.selectedCategory=null;
vm.filteredTransactions=[];
};
vm._getCurrentMonth=function(){
var now=new Date();
var year=now.getFullYear();
var month=(now.getMonth()+1).toString().padStart(2,'0');
return year+'-'+month;
};
vm.init();
}]);
})();