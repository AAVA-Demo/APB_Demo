(function(){
'use strict';
angular.module('creditCardAnalytics').controller('AnalyticsController',AnalyticsController);
AnalyticsController.$inject=['AnalyticsService','$scope'];
function AnalyticsController(AnalyticsService,$scope){
var vm=this;
vm.categoryData=[];
vm.monthlyData=[];
vm.loading=true;
vm.error=null;
vm.activeTab='category';
vm.init=function(){
AnalyticsService.getCategorySpending().then(function(data){
vm.categoryData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load category spending data';
vm.loading=false;
});
AnalyticsService.getMonthlyTrends().then(function(data){
vm.monthlyData=data;
},function(error){
vm.error='Failed to load monthly trends data';
});
};
vm.setActiveTab=function(tab){
vm.activeTab=tab;
};
vm.init();
}
})();