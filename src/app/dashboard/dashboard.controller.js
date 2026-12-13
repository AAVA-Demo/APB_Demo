(function(){
'use strict';
angular.module('dashboard.module').controller('DashboardController',['KPICalculationService','KPIDataFactory','$interval','$scope',function(KPICalculationService,KPIDataFactory,$interval,$scope){
const vm=this;
vm.kpis=null;
vm.isLoading=true;
vm.errorMessage=null;
function loadKPIs(){
vm.isLoading=true;
KPIDataFactory.getCardData().then(function(cardData){
vm.kpis=KPICalculationService.calculateKPIs(cardData);
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load KPI data';
vm.isLoading=false;
});
}
loadKPIs();
const refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();