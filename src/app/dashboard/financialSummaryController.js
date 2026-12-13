(function(){
'use strict';
angular.module('creditCardApp').controller('FinancialSummaryController',['kpiAggregationService','authService','$scope',function(kpiAggregationService,authService,$scope){
var vm=this;
vm.kpis={};
vm.isLoading=true;
function init(){
var token=authService.validateSession();
if(!token){
console.error('Authentication required');
return;
}
vm.isLoading=true;
kpiAggregationService.aggregateKPIs().then(function(data){
vm.kpis=data;
vm.isLoading=false;
}).catch(function(error){
vm.isLoading=false;
console.error('Error loading financial summary:',error);
});
}
init();
}]);
})();