(function(){
'use strict';
angular.module('creditCardApp').controller('dashboardController',['creditCardService','aggregationService','$scope','$interval',function(creditCardService,aggregationService,$scope,$interval){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.lastUpdated=null;
function loadDashboard(){
vm.loading=true;
creditCardService.getAllCards().then(function(cards){
vm.kpis=aggregationService.calculateKPIs(cards);
vm.lastUpdated=new Date();
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadDashboard();
const refreshInterval=$interval(function(){
loadDashboard();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();