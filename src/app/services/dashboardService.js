(function(){
'use strict';
angular.module('creditCardApp')
.service('dashboardService',['$http','$cacheFactory','authService',function($http,$cacheFactory,authService){
var self=this;
var cache=$cacheFactory('dashboardCache');
var CACHE_KEY='kpiData';
var CACHE_TTL=300000;
self.getKPIs=function(){
var cached=cache.get(CACHE_KEY);
if(cached&&(Date.now()-cached.timestamp<CACHE_TTL)){
return Promise.resolve(cached.data);
}
return $http.get('/api/dashboard/kpis').then(function(response){
cache.put(CACHE_KEY,{data:response.data,timestamp:Date.now()});
return response.data;
}).catch(function(error){
throw new Error('Failed to fetch KPI data: '+error.message);
});
};
self.refreshKPIs=function(){
cache.remove(CACHE_KEY);
return self.getKPIs();
};
}]);
})();