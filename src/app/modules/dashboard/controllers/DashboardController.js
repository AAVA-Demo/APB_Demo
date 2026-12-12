(function(){
'use strict';
angular.module('dashboard.module').controller('DashboardController',['$scope','$interval','AuthService','KpiService','CreditCardDataService',function($scope,$interval,AuthService,KpiService,CreditCardDataService){
const vm=this;
vm.kpis=[];
vm.loading=true;
const authResult=AuthService.isAuthenticated();
if(!authResult.authenticated){window.location.href='#/login';return;}
const userId=authResult.userId;
function loadKpiData(){
KpiService.getKpiData(userId).then(function(data){
vm.kpis=[{label:'Monthly Spend',value:data.monthlySpend,formattedValue:'$'+data.monthlySpend.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,','),icon:'glyphicon-credit-card',trend:'up'},{label:'Total Credit Limit',value:data.totalCreditLimit,formattedValue:'$'+data.totalCreditLimit.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,','),icon:'glyphicon-stats',trend:'neutral'},{label:'Available Credit',value:data.availableCredit,formattedValue:'$'+data.availableCredit.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,','),icon:'glyphicon-ok-circle',trend:'up'},{label:'Outstanding Amount',value:data.outstandingAmount,formattedValue:'$'+data.outstandingAmount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,','),icon:'glyphicon-exclamation-sign',trend:'down'}];
vm.lastUpdated=data.lastUpdated;
vm.loading=false;
$scope.$apply();
}).catch(function(){
vm.loading=false;
$scope.$apply();
});}
loadKpiData();
const refreshInterval=$interval(function(){
loadKpiData();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}
});
}]);
})();