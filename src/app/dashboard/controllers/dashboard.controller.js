(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['$scope','$interval','KpiAggregationService',function($scope,$interval,KpiAggregationService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.loadKpis=function(){
KpiAggregationService.getKpis().then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
if(!$scope.$$phase){$scope.$apply();}
}).catch(function(err){
console.error('Error loading KPIs:',err);
vm.loading=false;
if(!$scope.$$phase){$scope.$apply();}
});
};
vm.loadKpis();
var refreshInterval=$interval(function(){
vm.loadKpis();
},60000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}
});
}]);
})();