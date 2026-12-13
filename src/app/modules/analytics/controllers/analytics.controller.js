(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['AnalyticsService','$scope','$q',function(AnalyticsService,$scope,$q){
var vm=this;
vm.categoryData=[];
vm.monthlyTrends=[];
vm.cardSpendData=[];
vm.filters={dateFrom:null,dateTo:null,cardIds:[],categories:[]};
vm.loading=true;
vm.error=null;
vm.cards=[];
vm.allCategories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
vm.init=function(){
var sixMonthsAgo=new Date();
sixMonthsAgo.setMonth(sixMonthsAgo.getMonth()-6);
vm.filters.dateFrom=sixMonthsAgo;
vm.filters.dateTo=new Date();
vm.loadAnalytics();
};
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
AnalyticsService.getSpendingAnalytics(vm.filters).then(function(data){
vm.categoryData=data.categorySpend;
vm.monthlyTrends=data.monthlyTrends;
vm.cardSpendData=data.cardSpend;
vm.cards=data.cards||[];
vm.loading=false;
$scope.$broadcast('analytics:dataUpdated',{categoryData:vm.categoryData,monthlyTrends:vm.monthlyTrends,cardSpendData:vm.cardSpendData});
}).catch(function(err){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
};
vm.applyFilter=function(){
vm.loadAnalytics();
};
vm.clearFilters=function(){
var sixMonthsAgo=new Date();
sixMonthsAgo.setMonth(sixMonthsAgo.getMonth()-6);
vm.filters={dateFrom:sixMonthsAgo,dateTo:new Date(),cardIds:[],categories:[]};
vm.loadAnalytics();
};
vm.onChartDrillDown=function(category){
if(category){
vm.filters.categories=[category];
vm.loadAnalytics();
}
};
vm.init();
}]);
})();