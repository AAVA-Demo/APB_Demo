(function(){
'use strict';
angular.module('dashboard.module').controller('DashboardController',['$scope','KpiService','AuthService',function($scope,KpiService,AuthService){
const vm=this;
vm.loading=true;
vm.error=null;
vm.kpis=null;
vm.init=function(){
const token=AuthService.getToken();
if(!token){
vm.error='Authentication required';
vm.loading=false;
return;
}
KpiService.getDashboardKpis().then(function(data){
vm.kpis=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard KPIs';
vm.loading=false;
});
};
vm.refresh=function(){
vm.loading=true;
vm.error=null;
vm.init();
};
vm.init();
}]);
})();