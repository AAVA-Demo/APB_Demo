(function(){
'use strict';
angular.module('analytics').controller('AnalyticsController',['$scope','AnalyticsService','CategoryService',function($scope,AnalyticsService,CategoryService){
const vm=this;
vm.loading=true;
vm.error=null;
vm.monthlyTrends=[];
vm.categoryBreakdown={};
vm.selectedCategory=null;
vm.init=function(){
const userId='user-001';
AnalyticsService.getSpendingData(userId,12).then(function(data){
vm.monthlyTrends=data.monthlyTrends;
vm.categoryBreakdown=CategoryService.categorizeTransactions(data.transactions);
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load analytics data';
vm.loading=false;
});
};
vm.filterByCategory=function(category){
vm.selectedCategory=category;
};
vm.init();
}]);
})();