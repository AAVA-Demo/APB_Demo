(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','TransactionDataService','CategorizationService','TrendAnalyzerService',function($scope,TransactionDataService,CategorizationService,TrendAnalyzerService){
const vm=this;
vm.analyticsData={};
vm.loading=true;
vm.error=null;
vm.categoryData={labels:[],data:[]};
vm.trendData={labels:[],series:['Total Spend'],data:[[]]};
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
const endDate=new Date();
const startDate=new Date();
startDate.setMonth(startDate.getMonth()-6);
const dateRange={start:startDate,end:endDate};
TransactionDataService.getTransactions(dateRange).then(function(transactions){
const categorized=CategorizationService.categorizeTransactions(transactions);
const trends=TrendAnalyzerService.computeTrends(categorized);
vm.analyticsData={
categorySpending:categorized.categorySpending,
monthlyTrends:trends,
totalSpend:categorized.totalSpend,
dateRange:dateRange
};
vm.categoryData.labels=categorized.categorySpending.map(function(c){return c.category;});
vm.categoryData.data=categorized.categorySpending.map(function(c){return c.totalAmount;});
vm.trendData.labels=trends.map(function(t){return t.month+' '+t.year;});
vm.trendData.data[0]=trends.map(function(t){return t.totalSpend;});
$scope.categoryData=vm.categoryData;
$scope.trendData=vm.trendData;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
};
vm.loadAnalytics();
}]);
})();