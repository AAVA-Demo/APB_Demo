(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['$scope','$interval','AuthService','CreditCardDataService','KPIAggregationService',function($scope,$interval,AuthService,CreditCardDataService,KPIAggregationService){
const vm=this;
vm.kpis={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0};
vm.isLoading=true;
vm.error=null;
vm.userId=null;
const loadDashboard=function(){
vm.isLoading=true;
vm.error=null;
AuthService.validateSession().then(userId=>{
vm.userId=userId;
return CreditCardDataService.getCardsSummary(userId);
}).then(cards=>{
vm.cards=cards;
vm.kpis=KPIAggregationService.aggregateKPIs(cards);
vm.isLoading=false;
}).catch(error=>{
vm.error='Failed to load dashboard data. Please try again.';
vm.isLoading=false;
console.error('Dashboard load error:',error);
});
};
loadDashboard();
const refreshInterval=$interval(loadDashboard,300000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();