(function(){
'use strict';
angular.module('creditCardDashboardModule').controller('DashboardKpiController',['CreditCardDataService','TransactionProcessingService','DataRefreshFactory','$scope',function(CreditCardDataService,TransactionProcessingService,DataRefreshFactory,$scope){
var vm=this;
vm.kpiData={};
vm.loading=true;
vm.error=null;
vm.loadKpiData=function(){
vm.loading=true;
vm.error=null;
CreditCardDataService.fetchCardData().then(function(cardData){
return TransactionProcessingService.fetchTransactionSummary().then(function(txnData){
vm.kpiData={
monthlySpend:txnData.monthlySpend,
totalCreditLimit:cardData.totalCreditLimit,
availableCredit:cardData.totalAvailableCredit,
outstandingAmount:txnData.outstandingAmount,
lastUpdated:txnData.lastUpdated
};
vm.loading=false;
});
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
console.error('Dashboard KPI Error:',error);
});
};
vm.loadKpiData();
DataRefreshFactory.startRefresh(function(){
vm.loadKpiData();
},30000);
$scope.$on('$destroy',function(){
DataRefreshFactory.stopRefresh();
});
}]);
})();