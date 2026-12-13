(function(){
'use strict';
angular.module('creditCardDashboard').service('DashboardService',DashboardService);
DashboardService.$inject=['CreditCardDataService','KPICalculatorFactory','$q'];
function DashboardService(CreditCardDataService,KPICalculatorFactory,$q){
var vm=this;
var cache={data:null,timestamp:null};
var CACHE_TTL=300000;
vm.loadDashboard=function(){
var now=Date.now();
if(cache.data&&cache.timestamp&&(now-cache.timestamp)<CACHE_TTL){
return $q.resolve(cache.data);
}
return CreditCardDataService.getAllCards().then(function(cards){
var kpiData=KPICalculatorFactory.calculateKPIs(cards);
cache.data=kpiData;
cache.timestamp=now;
return kpiData;
});
};
vm.clearCache=function(){
cache.data=null;
cache.timestamp=null;
};
}
})();