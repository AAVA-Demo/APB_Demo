(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','KPICalculatorFactory',function($scope,$interval,KPICalculatorFactory){
var vm=this;
vm.kpis={};
vm.cardSummaries=[];
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
vm.error=null;
KPICalculatorFactory.calculateKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
console.error('Dashboard error:',error);
});
}
loadKPIs();
var refreshInterval=$interval(function(){
loadKPIs();
},60000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();