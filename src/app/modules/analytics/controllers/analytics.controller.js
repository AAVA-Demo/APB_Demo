(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','AnalyticsService','$filter',function($scope,AnalyticsService,$filter){
var vm=this;
vm.analyticsData={};
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
function init(){
var endDate=new Date();
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-12);
var startStr=startDate.toISOString().split('T')[0];
var endStr=endDate.toISOString().split('T')[0];
AnalyticsService.getSpendingAnalytics(startStr,endStr).then(function(analytics){
vm.analyticsData=analytics;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
vm.filterByCategory=function(category){
vm.selectedCategory=category;
};
vm.clearFilter=function(){
vm.selectedCategory=null;
};
init();
}]);
})();