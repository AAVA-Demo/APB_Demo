(function(){
'use strict';
angular.module('creditCardApp.analytics').controller('AnalyticsController',['AnalyticsService','CategorizationService','$scope',function(AnalyticsService,CategorizationService,$scope){
var vm=this;
vm.analyticsSummary={monthlyTrends:[],cardWiseSpend:[],categoryWiseSpend:[]};
vm.loading=true;
vm.error=null;
vm.dateRange={startDate:null,endDate:null};
function initDateRange(){
var today=new Date();
var sixMonthsAgo=new Date();
sixMonthsAgo.setMonth(today.getMonth()-6);
vm.dateRange.startDate=sixMonthsAgo.toISOString().split('T')[0];
vm.dateRange.endDate=today.toISOString().split('T')[0];
}
function loadAnalytics(){
vm.loading=true;
vm.error=null;
AnalyticsService.getTransactionData(vm.dateRange).then(function(transactions){
var categorized=CategorizationService.categorizeTransactions(transactions);
vm.analyticsSummary.monthlyTrends=AnalyticsService.aggregateMonthlyTrends(categorized);
vm.analyticsSummary.cardWiseSpend=AnalyticsService.aggregateCardWiseSpend(categorized);
vm.analyticsSummary.categoryWiseSpend=AnalyticsService.aggregateCategoryWiseSpend(categorized);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
vm.refreshAnalytics=function(){
loadAnalytics();
};
initDateRange();
loadAnalytics();
}]);
})();