(function(){
'use strict';
angular.module('creditCardApp.dashboard').controller('DashboardController',['$scope','$interval','KPICalculationService','CreditCardDataFactory',function($scope,$interval,KPICalculationService,CreditCardDataFactory){
const vm=this;
vm.dashboardData={kpis:{},cards:[],totalCards:0};
vm.loading=true;
vm.error=null;
function loadDashboard(){
vm.loading=true;
KPICalculationService.refreshKPIs().then(function(kpis){
vm.dashboardData.kpis=kpis;
return CreditCardDataFactory.fetchCards();
}).then(function(cards){
vm.dashboardData.cards=cards;
vm.dashboardData.totalCards=cards.length;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadDashboard();
const refreshInterval=$interval(function(){
KPICalculationService.refreshKPIs().then(function(kpis){
vm.dashboardData.kpis=kpis;
});
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
$scope.dashboardData=vm.dashboardData;
$scope.loading=vm.loading;
$scope.error=vm.error;
}]);
})();