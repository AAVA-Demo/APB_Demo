(function(){
'use strict';
angular.module('creditCardApp').service('KPIDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('kpiCache');
this.fetchKPIData=function(){
var cachedData=cache.get('kpiData');
if(cachedData){
return $q.resolve(cachedData);
}
return $http.get('/api/kpi').then(function(response){
var kpiData={
monthlySpend:response.data.monthlySpend||0,
totalCreditLimit:response.data.totalCreditLimit||0,
availableCredit:response.data.availableCredit||0,
outstandingAmount:response.data.outstandingAmount||0,
lastUpdated:new Date(response.data.lastUpdated||Date.now())
};
cache.put('kpiData',kpiData);
return kpiData;
},function(error){
return $q.reject(error);
});
};
}]);
})();