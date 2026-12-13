(function(){
'use strict';
angular.module('creditCardApp').controller('TransactionAnalyticsController',['TransactionDataService','AnalyticsEngineService','$scope','$filter',function(TransactionDataService,AnalyticsEngineService,$scope,$filter){
var vm=this;
vm.categoryAnalytics=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.error=null;
vm.filters={dateRange:null,category:null};
var userId='user123';
function loadAnalytics(){
vm.loading=true;
vm.error=null;
TransactionDataService.getTransactions(userId).then(function(transactions){
var analytics=AnalyticsEngineService.processAnalytics(transactions);
vm.categoryAnalytics=analytics.categoryAnalytics;
vm.monthlyTrends=analytics.monthlyTrends;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics';
vm.loading=false;
});
}
vm.applyFilter=function(){
loadAnalytics();
};
vm.drillDown=function(category){
vm.selectedCategory=category;
};
loadAnalytics();
}]);
})();