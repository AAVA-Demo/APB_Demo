(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['$scope','AnalyticsService','KPIService',function($scope,AnalyticsService,KPIService){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.isLoading=true;
vm.error=null;
vm.$onInit=function(){
loadAnalytics();
};
function loadAnalytics(){
vm.isLoading=true;
AnalyticsService.getCategorySpending().then(function(categoryData){
vm.categoryData=categoryData;
vm.categoryLabels=categoryData.map(function(c){return c.category;});
vm.categoryValues=categoryData.map(function(c){return c.amount;});
return AnalyticsService.getMonthlyTrends();
}).then(function(trendData){
vm.trendData=trendData;
vm.trendLabels=trendData.map(function(t){return t.month;});
vm.trendValues=trendData.map(function(t){return t.totalSpend;});
vm.isLoading=false;
vm.error=null;
}).catch(function(error){
vm.error='Failed to load analytics. Please try again.';
vm.isLoading=false;
});
}
}]);
})();