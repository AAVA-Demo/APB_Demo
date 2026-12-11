(function(){
'use strict';
angular.module('app.analytics').controller('AnalyticsController',['$scope','SpendingAnalyticsService',function($scope,SpendingAnalyticsService){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.dateRange={from:null,to:null};
function getLastSixMonths(){
var months=[];
var now=new Date();
for(var i=5;i>=0;i--){
var d=new Date(now.getFullYear(),now.getMonth()-i,1);
var endDate=new Date(d.getFullYear(),d.getMonth()+1,0);
months.push({
label:d.toLocaleString('default',{month:'short'}),
year:d.getFullYear(),
start:d.toISOString().split('T')[0],
end:endDate.toISOString().split('T')[0]
});
}
return months;
}
function init(){
vm.loading=true;
var now=new Date();
var sixMonthsAgo=new Date(now.getFullYear(),now.getMonth()-6,1);
vm.dateRange={from:sixMonthsAgo.toISOString().split('T')[0],to:now.toISOString().split('T')[0]};
SpendingAnalyticsService.getCategorySpending(vm.dateRange).then(function(data){
vm.categoryData=data;
$scope.$apply();
},function(error){
vm.error='Failed to load category spending';
console.error(error);
$scope.$apply();
});
var months=getLastSixMonths();
SpendingAnalyticsService.getMonthlyTrends(months).then(function(data){
vm.trendData=data;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load monthly trends';
vm.loading=false;
console.error(error);
$scope.$apply();
});
}
init();
}]);
})();