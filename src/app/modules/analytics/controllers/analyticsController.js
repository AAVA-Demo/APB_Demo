(function(){
'use strict';
angular.module('creditCardAnalyticsModule').controller('AnalyticsController',['$scope','$filter','AnalyticsService',function($scope,$filter,AnalyticsService){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.filters={startDate:new Date(new Date().setMonth(new Date().getMonth()-6)),endDate:new Date()};
function loadAnalytics(){
vm.loading=true;
AnalyticsService.getSpendingInsights(vm.filters).then(function(data){
vm.analyticsData=data;
$scope.analyticsData=data;
vm.loading=false;
$scope.$broadcast('analyticsDataLoaded',data);
},function(error){
vm.error='Failed to load analytics';
vm.loading=false;
});
}
vm.applyFilters=function(){
loadAnalytics();
};
loadAnalytics();
}]);
angular.module('creditCardAnalyticsModule',[]);
})();