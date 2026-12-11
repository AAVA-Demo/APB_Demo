(function(){
'use strict';
angular.module('analytics.module').controller('AnalyticsDashboardController',['$scope','AnalyticsService',function($scope,AnalyticsService){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.selectedPeriod='12months';
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
AnalyticsService.getCategorySpending(vm.selectedPeriod).then(function(data){
vm.categoryData=data.categoryData;
vm.trendData=data.trendData;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load analytics data';
vm.loading=false;
});
};
vm.filterByCategory=function(category){
vm.selectedCategory=category;
};
vm.loadAnalytics();
$scope.$watch('vm.selectedPeriod',function(newVal,oldVal){
if(newVal!==oldVal){
vm.loadAnalytics();
}
});
}]);
})();