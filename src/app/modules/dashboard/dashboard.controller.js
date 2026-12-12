(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['$scope','KPICalculationService',function($scope,KPICalculationService){
var vm=this;
vm.loading=true;
vm.error=null;
$scope.kpiData=null;
vm.loadKPIs=function(){
vm.loading=true;
vm.error=null;
KPICalculationService.calculateKPIs().then(function(kpi){
$scope.kpiData=kpi;
vm.loading=false;
},function(err){
vm.error='Failed to load KPIs. Please try again.';
vm.loading=false;
});
};
vm.loadKPIs();
}]);
})();