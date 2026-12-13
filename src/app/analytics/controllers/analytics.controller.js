(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController',['$scope','AuthService','TransactionDataService','AnalyticsEngineService',function($scope,AuthService,TransactionDataService,AnalyticsEngineService){
const vm=this;
vm.categorySpending=[];
vm.monthlyTrends=[];
vm.selectedPeriod='12months';
vm.isLoading=true;
vm.error=null;
vm.periodOptions=[{value:'3months',label:'Last 3 Months'},{value:'6months',label:'Last 6 Months'},{value:'12months',label:'Last 12 Months'}];
vm.updatePeriod=function(newPeriod){
vm.selectedPeriod=newPeriod;
loadAnalytics();
};
const loadAnalytics=function(){
vm.isLoading=true;
vm.error=null;
AuthService.validateSession().then(userId=>{
return TransactionDataService.getTransactions(userId,vm.selectedPeriod);
}).then(transactions=>{
vm.transactions=transactions;
vm.categorySpending=AnalyticsEngineService.calculateCategorySpending(transactions);
vm.monthlyTrends=AnalyticsEngineService.calculateMonthlyTrends(transactions);
vm.isLoading=false;
}).catch(error=>{
vm.error='Failed to load analytics data. Please try again.';
vm.isLoading=false;
console.error('Analytics load error:',error);
});
};
loadAnalytics();
}]);
})();