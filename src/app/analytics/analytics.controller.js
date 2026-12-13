(function(){
'use strict';
angular.module('app.analytics').controller('AnalyticsController',['$scope','AnalyticsService','AuthService',function($scope,AnalyticsService,AuthService){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
var userId=AuthService.getUserId();
function loadAnalytics(){
vm.loading=true;
AnalyticsService.getSpendingAnalytics(userId).then(function(data){
vm.analyticsData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
loadAnalytics();
}]);
})();