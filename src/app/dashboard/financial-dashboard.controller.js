(function(){
'use strict';
angular.module('creditCardApp')
.controller('FinancialDashboardController',['$scope','$interval','ApiGatewayService','KpiAggregationFactory',function($scope,$interval,ApiGatewayService,KpiAggregationFactory){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.loadDashboard=function(){
vm.loading=true;
vm.error=null;
ApiGatewayService.getCreditCardData().then(function(data){
vm.kpis=KpiAggregationFactory.calculateKpis(data);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
vm.refresh=function(){
vm.loadDashboard();
};
vm.loadDashboard();
const refreshInterval=$interval(function(){
vm.loadDashboard();
},30000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();