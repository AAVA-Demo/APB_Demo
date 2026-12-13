(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['$scope','$interval','CreditCardService',function($scope,$interval,CreditCardService){
var vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
vm.error=null;
CreditCardService.getKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(function(){
loadKPIs();
},60000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}
});
}]);
})();