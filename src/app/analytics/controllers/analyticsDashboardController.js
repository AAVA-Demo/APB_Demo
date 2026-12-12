(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsDashboardController',['$scope','AnalyticsApiService','SpendingAnalyticsFactory',function($scope,AnalyticsApiService,SpendingAnalyticsFactory){
var vm=this;
vm.categoryData=[];
vm.selectedCategory=null;
vm.loading=true;
vm.error=null;
var userId='user123';
function loadAnalytics(){
vm.loading=true;
AnalyticsApiService.getTransactions(userId,null).then(function(transactions){
vm.categoryData=SpendingAnalyticsFactory.processCategorySpending(transactions);
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
loadAnalytics();
vm.onCategorySelected=function(category){
vm.selectedCategory=category;
};
}]);
})();