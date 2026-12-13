(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['AnalyticsService','$scope','$filter',function(AnalyticsService,$scope,$filter){
var vm=this;
vm.analyticsData={};
vm.loading=true;
vm.dateRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-12)),endDate:new Date()};
vm.selectedCategory=null;
vm.loadAnalytics=function(){
vm.loading=true;
AnalyticsService.getSpendingAnalytics(vm.dateRange).then(function(data){
vm.analyticsData=data;
vm.loading=false;
});
};
vm.drillDownCategory=function(category){
vm.selectedCategory=category;
};
vm.clearDrillDown=function(){
vm.selectedCategory=null;
};
vm.loadAnalytics();
}]);
AnalyticsController.$inject=['AnalyticsService','$scope','$filter'];
})();