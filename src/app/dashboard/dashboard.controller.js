(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['$scope','$interval','KPIAggregationService','CreditCardDataService','AuthService',function($scope,$interval,KPIAggregationService,CreditCardDataService,AuthService){
var vm=this;
vm.kpiData={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0};
vm.lastUpdated=null;
vm.isLoading=true;
var refreshInterval;
init();
function init(){
AuthService.validateSession().then(function(user){
vm.userId=user.userId;
loadKPIData();
refreshInterval=$interval(loadKPIData,30000);
},function(error){
vm.isLoading=false;
alert('Authentication failed');
});
}
function loadKPIData(){
CreditCardDataService.getCardSummaries(vm.userId).then(function(cards){
vm.kpiData=KPIAggregationService.calculateKPIs(cards);
vm.lastUpdated=new Date();
vm.isLoading=false;
},function(error){
vm.isLoading=false;
alert('Failed to load KPI data');
});
}
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}
});
}]);
})();