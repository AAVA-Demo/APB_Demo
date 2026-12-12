(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsDashboardController',['$scope','AnalyticsService','TransactionService',function($scope,AnalyticsService,TransactionService){
const vm=this;
vm.analytics=null;
vm.loading=true;
vm.error=null;
vm.selectedCard=null;
vm.dateRange={start:new Date(new Date().setMonth(new Date().getMonth()-12)),end:new Date()};
const userId='user123';
function loadAnalytics(){
AnalyticsService.getSpendingAnalytics(userId,{start:vm.dateRange.start.toISOString(),end:vm.dateRange.end.toISOString()}).then(function(data){
vm.analytics=data;
vm.filteredAnalytics=data;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
$scope.$apply();
});
}
loadAnalytics();
vm.filterByCard=function(cardId){
if(!cardId){
vm.filteredAnalytics=vm.analytics;
vm.selectedCard=null;
}else{
vm.selectedCard=cardId;
const cardSpend=vm.analytics.cardWiseSpend.find(function(c){return c.cardId===cardId;});
if(cardSpend){
vm.filteredAnalytics={categoryBreakdown:vm.analytics.categoryBreakdown.map(function(cat){
return{category:cat.category,amount:cat.amount*(cardSpend.percentage/100),percentage:cat.percentage};
}),monthlyTrends:vm.analytics.monthlyTrends};
}
}
$scope.$broadcast('analyticsUpdated',vm.filteredAnalytics);
};
}]);
})();