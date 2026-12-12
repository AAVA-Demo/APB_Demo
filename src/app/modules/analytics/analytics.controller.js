(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['SpendingAnalyticsService','AuthFactory','$scope',function(SpendingAnalyticsService,AuthFactory,$scope){
var vm=this;
vm.analyticsData={monthlyTrends:[],categoryBreakdown:[],cardWiseBreakdown:[]};
vm.loading=true;
vm.error=null;
function loadAnalytics(){
vm.loading=true;
var userId=AuthFactory.getUserId();
var endDate=new Date();
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-12);
SpendingAnalyticsService.getAnalyticsData(userId,startDate,endDate).then(function(data){
vm.analyticsData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
loadAnalytics();
}]);
})();