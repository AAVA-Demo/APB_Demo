(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',AnalyticsController);
AnalyticsController.$inject=['AnalyticsService','CategoryService','$scope','$filter','$timeout'];
function AnalyticsController(AnalyticsService,CategoryService,$scope,$filter,$timeout){
var vm=this;
vm.categorySpending=[];
vm.monthlyTrends=[];
vm.categories=CategoryService.getCategories();
vm.selectedCategory=null;
vm.dateRange={from:null,to:null};
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
var loadTimeout=null;
vm.loadAnalytics=function(){
if(loadTimeout){
$timeout.cancel(loadTimeout);
}
loadTimeout=$timeout(function(){
vm.loading=true;
vm.error=null;
AnalyticsService.loadAnalytics(vm.dateRange,vm.selectedCard).then(function(data){
vm.categorySpending=data.categorySpending;
vm.monthlyTrends=data.monthlyTrends;
vm.totalTransactions=data.totalTransactions;
vm.loading=false;
},function(err){
vm.error='Failed to load analytics. Please try again.';
vm.loading=false;
});
},300);
};
vm.applyFilter=function(){
vm.loadAnalytics();
};
vm.clearFilters=function(){
vm.selectedCategory=null;
vm.dateRange={from:null,to:null};
vm.selectedCard=null;
vm.loadAnalytics();
};
$scope.$watch('vm.selectedCategory',function(newVal,oldVal){
if(newVal!==oldVal){
if(newVal){
vm.categorySpending=vm.categorySpending.filter(function(c){return c.category===newVal;});
}else{
vm.loadAnalytics();
}
}
});
vm.loadAnalytics();
}
})();