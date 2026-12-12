(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['$scope','AnalyticsDataService',function($scope,AnalyticsDataService){
const vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.dateRange={start:new Date(new Date().setMonth(new Date().getMonth()-12)),end:new Date()};
vm.loadAnalytics=function(){
vm.loading=true;
AnalyticsDataService.getAnalytics(vm.dateRange).then(function(data){
vm.analyticsData=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data.';
vm.loading=false;
});
};
vm.loadAnalytics();
}]);
})();