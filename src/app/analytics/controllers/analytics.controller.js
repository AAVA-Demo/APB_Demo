(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','AnalyticsService','$filter',function($scope,AnalyticsService,$filter){
var vm=this;
vm.analyticsData=null;
vm.isLoading=true;
vm.error=null;
vm.categoryChart=null;
vm.trendChart=null;
function init(){
var dateRange={startDate:new Date(new Date().getFullYear(),0,1),endDate:new Date()};
AnalyticsService.getSpendingAnalytics(dateRange).then(function(data){
vm.analyticsData=data;
vm.isLoading=false;
$scope.$broadcast('analyticsDataLoaded',data);
},function(error){
vm.error='Failed to load analytics data';
vm.isLoading=false;
});
}
init();
}]);
})();