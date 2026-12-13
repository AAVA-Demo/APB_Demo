(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','KPIAggregationService','CreditCardDataFactory','$interval',function($scope,KPIAggregationService,CreditCardDataFactory,$interval){
var vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
vm.error=null;
function loadDashboardData(){
vm.loading=true;
KPIAggregationService.getConsolidatedKPIs().then(function(kpis){
vm.kpis=kpis;
return CreditCardDataFactory.fetchAllCreditCards();
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
console.error('Dashboard error:',error);
});
}
loadDashboardData();
var refreshInterval=$interval(loadDashboardData,60000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}
});
}]);
})();