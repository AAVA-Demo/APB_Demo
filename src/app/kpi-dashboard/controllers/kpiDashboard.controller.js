(function(){
'use strict';
angular.module('kpiDashboard').controller('KPIDashboardController',['$scope','KPIAggregationService','CardDataSourceService','TransactionDataService',function($scope,KPIAggregationService,CardDataSourceService,TransactionDataService){
var vm=this;
vm.kpis={};
vm.loading=true;
KPIAggregationService.getAggregatedKPIs().then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
console.error('Error loading KPIs:',error);
vm.loading=false;
});
}]);
})();